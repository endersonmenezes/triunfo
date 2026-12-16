import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Ponto } from "@/data/triunfo";
import { BotaoSelecao } from "./selecao";

/** Linha tecnica do ponto: arte, spot, telas e horario, so o que existe. */
export function linhaTecnica(p: Ponto) {
  return [p.resolucao.replace("x", " x "), p.spot, p.telas ? `${p.telas} ${p.telas > 1 ? "telas" : "tela"}` : null, p.horario]
    .filter(Boolean)
    .join(", ");
}

/*
 * Cartao de ponto do inventario. Na home abre a ficha rapida (onFicha);
 * nas paginas internas leva para a pagina do ponto.
 */
export function CartaoPonto({ p, onFicha, extra }: { p: Ponto; onFicha?: (p: Ponto) => void; extra?: ReactNode }) {
  const aud = p.audienciaDia ?? p.audienciaMes;
  return (
    <li className="ponto">
      {p.foto ? (
        <img src={p.foto} alt={`Foto do ponto ${p.nome}`} loading="lazy" width={124} height={132} />
      ) : (
        <div className="sem-foto">Foto a receber da Triunfo</div>
      )}
      <div>
        <h3>{p.nome}</h3>
        <p className="end">{[p.endereco, p.bairro].filter(Boolean).join(", ")}</p>
        {aud && <p className="aud">{aud.valor}</p>}
        <p className="tec">{linhaTecnica(p)}</p>
        {extra}
        <div className="acoes">
          {onFicha ? (
            <button type="button" onClick={() => onFicha(p)}>
              Ver ficha
            </button>
          ) : (
            <Link to={`/pontos/${p.slug}`}>Ver o ponto</Link>
          )}
          <BotaoSelecao slug={p.slug} />
        </div>
      </div>
    </li>
  );
}
