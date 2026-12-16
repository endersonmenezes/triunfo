import { Link } from "react-router-dom";
import type { Formato } from "@/data/triunfo";

/*
 * Grade de formatos com a foto real de cada um. Com os seis formatos, o
 * primeiro e o ultimo ocupam o dobro; com cinco (pagina de formato), todos iguais.
 */
export function Telhas({ formatos }: { formatos: Formato[] }) {
  const seis = formatos.length === 6;
  return (
    <div className={"telhas" + (formatos.length === 5 ? " cinco" : "")}>
      {formatos.map((f, i) => {
        const larga = seis ? i === 0 || i === formatos.length - 1 : formatos.length === 5 && i === 0;
        return (
          <Link key={f.slug} className={"telha" + (larga ? " larga" : "")} to={`/formatos/${f.slug}`}>
            <img src={f.foto} alt={f.fotoAlt} loading="lazy" />
            <div className="txt">
              <b>{f.curto}</b>
              <small>{f.numeros[0].valor}</small>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
