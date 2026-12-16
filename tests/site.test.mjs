import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";

const sitemap = readFileSync("public/sitemap.xml", "utf8");
const rotas = [...sitemap.matchAll(/<loc>https:\/\/triunfoooh\.com\.br(\/[^<]*)<\/loc>/g)].map(
  (match) => match[1],
);
const rotasAdicionais = ["/anunciar/", "/404.html"];

function arquivoDaRota(rota) {
  if (rota === "/404.html") return "dist/404.html";
  return join("dist", rota.replace(/^\/+/, ""), "index.html");
}

test("toda URL do sitemap tem uma página estática", () => {
  assert.ok(rotas.length > 0);
  for (const rota of rotas) {
    assert.ok(existsSync(arquivoDaRota(rota)), `página ausente: ${rota}`);
  }
});

test("as páginas contêm o aplicativo e todos os assets referenciados", () => {
  for (const rota of [...rotas, ...rotasAdicionais]) {
    const arquivo = arquivoDaRota(rota);
    assert.ok(existsSync(arquivo), `HTML ausente: ${rota}`);
    const html = readFileSync(arquivo, "utf8");
    assert.match(html, /<div id="root"><\/div>/, `aplicativo ausente: ${rota}`);
    const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((match) => match[1]);
    assert.ok(assets.some((asset) => asset.endsWith(".js")), `bundle JavaScript ausente: ${rota}`);
    assert.ok(assets.some((asset) => asset.endsWith(".css")), `CSS ausente: ${rota}`);
    for (const asset of assets) {
      assert.ok(existsSync(join("dist", asset)), `asset ausente em ${rota}: ${asset}`);
    }
  }
});

test("o build contém o domínio personalizado", () => {
  assert.equal(readFileSync("dist/CNAME", "utf8").trim(), "triunfoooh.com.br");
});

describe("build servido pelo Vite Preview", () => {
  let preview;
  let urlBase;
  let saida = "";

  before(async () => {
    preview = spawn(
      process.execPath,
      ["node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--port", "0", "--strictPort"],
      { stdio: ["ignore", "pipe", "pipe"] },
    );
    preview.stderr.on("data", (chunk) => { saida += chunk; });

    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("timeout ao iniciar o preview")), 10000);
      preview.once("exit", (codigo) => {
        clearTimeout(timeout);
        reject(new Error(`preview encerrou com código ${codigo}:\n${saida}`));
      });
      preview.stdout.on("data", (chunk) => {
        saida += chunk;
        const saidaLimpa = saida.replace(/\u001B\[[0-?]*[ -/]*[@-~]/g, "");
        const endereco = saidaLimpa.match(/Local:\s+http:\/\/127\.0\.0\.1:(\d+)\//);
        if (endereco) {
          clearTimeout(timeout);
          urlBase = `http://127.0.0.1:${endereco[1]}`;
          resolve();
        }
      });
    }).catch((erro) => assert.fail(`${erro.message}\n${saida}`));
  });

  after(async () => {
    if (!preview || preview.exitCode !== null) return;
    const encerrado = new Promise((resolve) => preview.once("exit", resolve));
    preview.kill("SIGTERM");
    await encerrado;
  });

  test("todas as rotas públicas respondem com o aplicativo", async () => {
    for (const rota of [...rotas, ...rotasAdicionais]) {
      const resposta = await fetch(`${urlBase}${rota}`);
      const html = await resposta.text();
      assert.equal(resposta.status, 200, `status inesperado: ${rota}`);
      assert.match(html, /<div id="root"><\/div>/, `aplicativo ausente na resposta: ${rota}`);
    }
  });
});
