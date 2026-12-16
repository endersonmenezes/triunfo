import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FONTE_PLANILHA, PONTOS, distanciaKm, formatoPorSlug, partirMedida, pontoPorSlug } from "@/data/triunfo";
import { CartaoPonto } from "@/components/triunfo/cartao-ponto";
import { Mapa } from "@/components/triunfo/mapa";
import { BotaoSelecao } from "@/components/triunfo/selecao";
import { CabecaPagina, Pagina, linkProposta } from "@/components/triunfo/ui";

/*
 * Pagina de ponto: a abertura escura com a foto do ponto e a audiencia em
 * numero grande; abaixo, os dados tecnicos para a arte ao lado do mapa.
 */

const distancia = (km: number) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1).replace(".", ",")} km`);

export default function TriunfoPonto() {
  const { slug = "" } = useParams();
  const p = pontoPorSlug(slug);

  useEffect(() => {
    if (p) document.title = `${p.nome}, Triunfo OOH`;
  }, [p]);

  if (!p) return <Navigate to="/" replace />;

  const f = formatoPorSlug(p.formato);
  const audiencia = p.audienciaDia ?? p.audienciaMes;
  const partes = audiencia ? partirMedida(audiencia.valor) : null;
  const dados = [
    ["Fluxo por mês", p.audienciaDia && p.audienciaMes ? p.audienciaMes.valor : null],
    ["Tamanho", p.tamanho?.valor],
    ["Telas", p.telas ? String(p.telas) : null],
    ["Tempo do spot", p.spot],
    ["Arte", `${p.resolucao.replace("x", " x ")}, ${p.orientacao}`],
    ["Horário", p.horario],
  ].filter((l): l is [string, string] => Boolean(l[1]));

  const perto =
    p.lat === null
      ? []
      : PONTOS.filter((o) => o.slug !== p.slug && o.lat !== null)
          .map((o) => ({ o, km: distanciaKm(p, o) }))
          .sort((a, b) => a.km - b.km)
          .slice(0, 4);

  return (
    <Pagina
      cabeca={
        <CabecaPagina
          trilha={[
            { to: "/pontos", nome: "Pontos" },
            ...(f ? [{ to: `/formatos/${f.slug}`, nome: f.nome }] : []),
          ]}
          titulo={p.nome}
          sub={`${[p.endereco, p.bairro, "Maringá"].filter(Boolean).join(", ")}.${p.observacao ? ` ${p.observacao}` : ""}`}
          midia={p.foto ? <img src={p.foto} alt={`Foto do ponto ${p.nome}`} /> : <div className="sem-foto">Foto a receber da Triunfo</div>}
        >
          {audiencia ? (
            <>
              <div className="fatos">
                <div>
                  {partes ? (
                    <>
                      <b>{partes.n}</b>
                      <span>{partes.resto}</span>
                    </>
                  ) : (
                    <b className="frase">{audiencia.valor}</b>
                  )}
                </div>
              </div>
              <p className="t-fonte">Fonte: {audiencia.fonte}.</p>
            </>
          ) : null}
          <div className="cabeca-acoes">
            <Link className="btn btn-ciano" to={linkProposta({ ponto: p.slug })}>
              Solicitar proposta deste ponto
            </Link>
            <BotaoSelecao slug={p.slug} className="link-acao" />
          </div>
        </CabecaPagina>
      }
    >
      <section className="bloco papel">
        <div className="wrap duas">
          <div>
            <h2 className="h2">Dados do ponto</h2>
            <dl className="dados">
              {dados.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="t-fonte">
              Fonte dos dados técnicos: {FONTE_PLANILHA}.{p.foto ? " Foto: mídia kit Triunfo 2026." : ""}
            </p>
          </div>
          <div>
            <h2 className="h2">Onde fica</h2>
            {p.lat !== null ? (
              <div className="moldura-mapa">
                <Mapa ativo={p.slug} altura="min(55vh, 460px)" zoom={15} />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {perto.length > 0 ? (
        <section className="bloco tinta">
          <div className="wrap">
            <h2 className="h2">Pontos perto deste</h2>
            <ul className="lista perto">
              {perto.map(({ o, km }) => (
                <CartaoPonto key={o.slug} p={o} extra={<p className="tec">A {distancia(km)} daqui</p>} />
              ))}
            </ul>
          </div>
        </section>
      ) : null}

    </Pagina>
  );
}
