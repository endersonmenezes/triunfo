import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CASES, formatoPorSlug } from "@/data/triunfo";
import { CabecaPagina, INSTITUCIONAL, Pagina } from "@/components/triunfo/ui";

/* Cases e imprensa: as campanhas que a Triunfo ja veiculou, com a materia quando ha. */
export default function TriunfoCases() {
  useEffect(() => {
    document.title = "Cases e imprensa, Triunfo OOH";
  }, []);

  return (
    <Pagina
      cabeca={
        <CabecaPagina
          trilha={[{ to: "/sobre", nome: "A Triunfo" }]}
          titulo="Cases e imprensa"
          secao={{ nome: "A Triunfo", paginas: INSTITUCIONAL }}
          sub="Campanhas que passaram pelas telas da Triunfo e o que a imprensa de Maringá publicou sobre elas."
        />
      }
    >
      <section className="bloco papel">
        <div className="wrap lista-cases">
          {CASES.map((c) => {
            const f = formatoPorSlug(c.formato);
            return (
              <article className="case" key={c.cliente}>
                <img src={c.foto} alt={c.fotoAlt} loading="lazy" />
                <div>
                  <p className="quando">{c.periodo}</p>
                  <h2>{c.cliente}</h2>
                  <p className="case-titulo">{c.titulo}</p>
                  <p>{c.resumo}</p>
                  <div className="linha-btn">
                    {c.imprensa ? (
                      <a className="link-acao" href={c.imprensa} target="_blank" rel="noreferrer">
                        Ler a matéria no Maringá Post
                      </a>
                    ) : null}
                    {f ? (
                      <Link className="link-acao" to={`/formatos/${f.slug}`}>
                        Ver a mídia usada
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Pagina>
  );
}
