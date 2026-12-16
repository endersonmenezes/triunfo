import { useEffect } from "react";
import { FORMATOS, PONTOS } from "@/data/triunfo";
import { Telhas } from "@/components/triunfo/telhas";
import { CabecaPagina, Pagina } from "@/components/triunfo/ui";

/* Midias: o catalogo de ambientes. Cada telha abre a pagina da midia com os pontos dela. */
export default function TriunfoFormatos() {
  useEffect(() => {
    document.title = "Mídias, Triunfo OOH";
  }, []);

  return (
    <Pagina
      cabeca={
        <CabecaPagina
          titulo="Nossas mídias"
          sub={`São ${FORMATOS.length} mídias em ${PONTOS.length} pontos de Maringá. Escolha uma para ver os pontos, a audiência e a medida da arte.`}
        />
      }
    >
      <section className="bloco tinta formatos-pag">
        <div className="wrap">
          <Telhas formatos={FORMATOS} />
        </div>
      </section>

      <section className="bloco papel">
        <div className="wrap texto-curto">
          <h2 className="h2">Planos combinados</h2>
          <p>
            Uma mesma campanha pode estar em várias mídias ao mesmo tempo. Os painéis de LED dão cobertura nas principais avenidas. As TVs em
            elevadores, as academias, o restaurante e a ACIM permitem ações segmentadas por localização e perfil de público. A equipe
            comercial monta o plano conforme o objetivo e o orçamento.
          </p>
        </div>
      </section>
    </Pagina>
  );
}
