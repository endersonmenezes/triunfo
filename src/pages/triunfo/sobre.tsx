import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FONTE_KIT, FORMATOS, NUMEROS } from "@/data/triunfo";
import { Telhas } from "@/components/triunfo/telhas";
import { CabecaPagina, INSTITUCIONAL, Pagina } from "@/components/triunfo/ui";

/* Quem somos: a historia da Triunfo nas palavras do briefing, os numeros do kit e as midias. */
export default function TriunfoSobre() {
  useEffect(() => {
    document.title = "Quem somos, Triunfo OOH";
  }, []);

  return (
    <Pagina
      cabeca={
        <CabecaPagina
          trilha={[{ to: "/sobre", nome: "A Triunfo" }]}
          titulo="Quem somos"
          secao={{ nome: "A Triunfo", paginas: INSTITUCIONAL }}
          sub="A Triunfo faz a marca do cliente ser vista em Maringá desde 2017."
          midia={<img src="/triunfo/pontos/av-parana.jpg" alt="Painel de LED da Triunfo na Av. Paraná com a Av. Colombo" />}
        />
      }
    >
      <section className="bloco papel">
        <div className="wrap sobre-grade">
          <div className="prosa">
            <p>
              A Triunfo posiciona campanhas em locais estratégicos da cidade, com grande circulação de veículos e pessoas. Assim as empresas
              alcançam o público durante a rotina diária, seja nas ruas, no trabalho, na academia, no elevador ou em momentos de lazer.
            </p>
            <p>
              A empresa nasceu em 2017 com a instalação de um painel de LED. Depois vieram as telas em elevadores, academias, restaurante e
              centros empresariais.
            </p>
            <p>
              O diferencial da rede é a diversidade e a complementaridade dos pontos de mídia. Uma mesma campanha pode ter ampla cobertura nas
              avenidas e também ações segmentadas por localização e perfil de público.
            </p>
          </div>
          <aside>
            <ul className="num-coluna">
              <li>
                <b>2017</b>
                <span>primeiro painel de LED</span>
              </li>
              <li>
                <b>Mais de 80</b>
                <span>telas publicitárias em Maringá</span>
              </li>
              {NUMEROS.slice(0, 2).map((n) => (
                <li key={n.n}>
                  <b>{n.n}</b>
                  <span>{n.rotulo}</span>
                </li>
              ))}
            </ul>
            <p className="t-fonte">Fonte: {FONTE_KIT}. O total de telas é o informado pela Triunfo.</p>
          </aside>
        </div>
      </section>

      <section className="bloco tinta">
        <div className="wrap">
          <div className="cab-linha">
            <h2 className="h2">Nossas mídias</h2>
            <Link className="link-acao" to="/formatos">
              Ver todas as mídias
            </Link>
          </div>
          <Telhas formatos={FORMATOS} />
        </div>
      </section>
    </Pagina>
  );
}
