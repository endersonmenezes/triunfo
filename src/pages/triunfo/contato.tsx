import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { EMPRESA, FORMATOS, formatoPorSlug, pontoPorSlug } from "@/data/triunfo";
import { CabecaPagina, Pagina, useCopiar } from "@/components/triunfo/ui";

/*
 * Contato: formulario de proposta. Sem servidor por tras, ele monta a
 * mensagem e abre o WhatsApp da Triunfo com tudo preenchido. Quem chega de
 * um ponto ou de um formato ja encontra o interesse marcado.
 */
export default function TriunfoContato() {
  const [params] = useSearchParams();
  const ponto = pontoPorSlug(params.get("ponto") ?? "");
  const formatoInicial = ponto?.formato ?? formatoPorSlug(params.get("formato") ?? "")?.slug;
  const [interesses, setInteresses] = useState<string[]>(formatoInicial ? [formatoInicial] : []);
  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);
  const { aviso, copiar } = useCopiar();
  const numero = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    document.title = "Contato, Triunfo OOH";
  }, []);

  function alternar(slug: string) {
    setInteresses((xs) => (xs.includes(slug) ? xs.filter((x) => x !== slug) : [...xs, slug]));
  }

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const nome = String(d.get("nome") ?? "").trim();
    if (!nome) {
      setErro("Escreva o seu nome para a Triunfo saber com quem fala.");
      return;
    }
    setErro("");
    const linhas = [
      "Olá! Vim pelo site da Triunfo e quero uma proposta.",
      `Nome: ${nome}`,
      d.get("empresa") ? `Empresa: ${d.get("empresa")}` : "",
      d.get("telefone") ? `Telefone: ${d.get("telefone")}` : "",
      ponto ? `Ponto: ${ponto.nome}` : "",
      interesses.length ? `Mídias de interesse: ${interesses.map((s) => formatoPorSlug(s)?.nome).join(", ")}` : "",
      d.get("mensagem") ? `Mensagem: ${d.get("mensagem")}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(linhas.join("\n"))}`;
    const janela = window.open(url, "_blank", "noopener");
    if (!janela) window.location.href = url;
    setEnviado(true);
  }

  return (
    <Pagina
      semPreRodape
      cabeca={
        <CabecaPagina
          titulo="Contato"
          sub="Peça informações, a disponibilidade dos pontos e uma proposta comercial. A equipe comercial da Triunfo responde pelo WhatsApp."
        />
      }
    >
      <section className="bloco papel">
        <div className="wrap contato-grade">
          <form className="form" onSubmit={enviar} noValidate>
            <h2 className="t-md">Solicitar proposta</h2>
            <label>
              <span>Nome</span>
              <input name="nome" autoComplete="name" required aria-invalid={erro ? true : undefined} aria-describedby={erro ? "erro-nome" : undefined} />
            </label>
            {erro ? (
              <p className="erro" id="erro-nome" role="alert">
                {erro}
              </p>
            ) : null}
            <div className="form-dupla">
              <label>
                <span>Empresa</span>
                <input name="empresa" autoComplete="organization" />
              </label>
              <label>
                <span>Telefone ou WhatsApp</span>
                <input name="telefone" type="tel" autoComplete="tel" inputMode="tel" />
              </label>
            </div>
            {ponto ? (
              <p className="form-ponto">
                Ponto: <b>{ponto.nome}</b>
              </p>
            ) : null}
            <fieldset>
              <legend>Mídias de interesse</legend>
              <div className="opcoes">
                {FORMATOS.map((f) => (
                  <label key={f.slug} className="opcao">
                    <input type="checkbox" checked={interesses.includes(f.slug)} onChange={() => alternar(f.slug)} />
                    <span>{f.nome}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label>
              <span>Mensagem</span>
              <textarea name="mensagem" rows={4} placeholder="Objetivo da campanha, período, público" />
            </label>
            <button type="submit" className="btn btn-ciano">
              Enviar pelo WhatsApp
            </button>
            <p className="form-nota" role="status">
              {enviado
                ? "O WhatsApp abriu em outra aba com a mensagem pronta. É só enviar por lá."
                : "Ao enviar, o WhatsApp abre com a mensagem pronta para a equipe comercial da Triunfo."}
            </p>
          </form>

          <aside className="contatos">
            <div>
              <h2 className="t-rotulo">WhatsApp e telefone</h2>
              <p className="contato-valor">
                <span ref={numero}>{EMPRESA.whatsappVisivel}</span>
              </p>
              <p className="contato-acao">
                <button type="button" className="link-acao" onClick={() => copiar(EMPRESA.whatsappVisivel, numero.current)}>
                  Copiar o número
                </button>
                <span className="copiado" role="status">
                  {aviso}
                </span>
              </p>
            </div>
            <div>
              <h2 className="t-rotulo">Instagram</h2>
              <p className="contato-valor">
                <a href={`https://www.instagram.com/${EMPRESA.instagram}/`} target="_blank" rel="noreferrer">
                  @{EMPRESA.instagram}
                </a>
              </p>
            </div>
            <div>
              <h2 className="t-rotulo">Cidade</h2>
              <p className="contato-valor">
                {EMPRESA.cidade}, {EMPRESA.uf}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </Pagina>
  );
}
