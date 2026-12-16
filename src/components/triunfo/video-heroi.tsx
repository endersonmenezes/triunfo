import { useEffect, useRef, useState } from "react";

/*
 * VideoHeroi — a primeira tela da home.
 *
 * E material real da Triunfo: o painel da Av. Mandacaru com a Av. Colombo,
 * do video que o Joao Rafael mandou em 14/10. O corte fica acima das legendas
 * do original e roda na metade da velocidade (a origem tem 60 quadros por
 * segundo, entao continua suave). O arquivo tem 720px de largura: nunca
 * mostrar maior que isso.
 *
 * Quem pede menos movimento recebe a foto, sem video rodando.
 */

const BASE = "/triunfo/media/painel-mandacaru";
const ALT = "Painel de LED da Triunfo aceso no cruzamento da Av. Mandacaru com a Av. Colombo, em Maringá";

export function VideoHeroi() {
  const ref = useRef<HTMLVideoElement>(null);
  const [parado, setParado] = useState(false);

  useEffect(() => {
    setParado(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || parado) return;
    // Safari no iOS exige a chamada explicita.
    v.play().catch(() => undefined);
  }, [parado]);

  if (parado) return <img src={BASE + ".jpg"} alt={ALT} width={720} height={940} />;

  return (
    <video
      ref={ref}
      src={BASE + ".mp4"}
      poster={BASE + ".jpg"}
      width={720}
      height={940}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={ALT}
    />
  );
}
