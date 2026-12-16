import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { FORMATOS, formatoPorSlug, partirMedida, pontosDoFormato } from "@/data/triunfo";
import { CartaoPonto } from "@/components/triunfo/cartao-ponto";
import { Mapa } from "@/components/triunfo/mapa";
import { Telhas } from "@/components/triunfo/telhas";
import { CabecaPagina, Pagina, linkProposta } from "@/components/triunfo/ui";

/*
 * Pagina de formato: a mesma abertura escura da home, com a foto do formato
 * no lugar do video e os numeros do kit. Logo abaixo vem a lista dos pontos,
 * que e o que a pessoa veio ver.
 */

const unico = (xs: string[]) => [...new Set(xs)];

export default function TriunfoFormato() {
  const { slug = "" } = useParams();
  const f = formatoPorSlug(slug);

  useEffect(() => {
    if (f) document.title = `${f.nome} em Maringá, Triunfo OOH`;
  }, [f]);

  if (!f) return <Navigate to="/" replace />;

  const pontos = pontosDoFormato(f.slug);
  const comMapa = pontos.filter((p) => p.lat !== null);
  const outros = FORMATOS.filter((o) => o.slug !== f.slug);

  // Cada combinacao diferente de arte, orientacao e spot vira um numero grande.
  const artes = unico(pontos.map((p) => `${p.resolucao.replace("x", " x ")}|${p.orientacao}, spot de ${p.spot}`)).map((a) => a.split("|"));

  return (
    <Pagina
      cabeca={
        <CabecaPagina
          trilha={[{ to: "/formatos", nome: "Mídias" }]}
          titulo={f.nome}
          sub={f.descricao}
          midia={<img src={f.foto} alt={f.fotoAlt} />}
        >
          <div className="fatos">
            {f.numeros.map((n) => {
              const partes = partirMedida(n.valor);
              return (
                <div key={n.valor}>
                  {partes ? (
                    <>
                      <b>{partes.n}</b>
                      <span>{partes.resto}</span>
                    </>
                  ) : (
                    <b className="frase">{n.valor}</b>
                  )}
                </div>
              );
            })}
          </div>
          <p className="t-fonte">Fonte: {unico(f.numeros.map((n) => n.fonte)).join(", ")}.</p>
          <div className="cabeca-acoes">
            <Link className="btn btn-ciano" to={linkProposta({ formato: f.slug })}>
              Solicitar proposta
            </Link>
          </div>
        </CabecaPagina>
      }
    >
      <section className="bloco papel">
        <div className="wrap">
          <h2 className="h2">{pontos.length > 1 ? `Os ${pontos.length} pontos` : "O ponto"}</h2>
          <div className="busca-grade">
            <ul className="lista">
              {pontos.map((p) => (
                <CartaoPonto key={p.slug} p={p} />
              ))}
            </ul>
            {comMapa.length > 0 ? (
              <div className="busca-mapa">
                <div className="moldura-mapa">
                  <Mapa filtro={f.slug} altura="min(60vh, 520px)" zoom={comMapa.length > 1 ? 13 : 15} />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bloco fundo arte">
        <div className="wrap">
          <h2 className="h2">A arte para esta mídia</h2>
          <div className="arte-grade">
            {artes.map((a) => (
              <div key={a.join()}>
                <b>{a[0]}</b>
                <span>{a[1]}</span>
              </div>
            ))}
          </div>
          <Link to="/anunciantes/medidas" className="link-acao">
            Ver as medidas de arte de todas as mídias
          </Link>
        </div>
      </section>

      <section className="bloco tinta">
        <div className="wrap">
          <h2 className="h2">Outras mídias</h2>
          <Telhas formatos={outros} />
        </div>
      </section>

    </Pagina>
  );
}
