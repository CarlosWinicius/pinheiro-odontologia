import { useEffect, useRef, useState } from "react";
import rostoAntes from "@/assets/caso-rosto-antes.webp";
import rostoDepois from "@/assets/caso-rosto-depois.webp";
import narizAntes from "@/assets/caso-nariz-antes.webp";
import narizDepois from "@/assets/caso-nariz-depois.webp";

// Fotos publicadas pela própria Dra. Meiryanne no Instagram, sem retoque.
// O recorte só alinha antes e depois na mesma altura e escala.
// Res. CFO 196/2019: só casos dela, com autorização escrita do paciente, nome e CRO na página (ficam na abertura e no rodapé),
// sem imagem do procedimento em andamento e sem promessa de resultado.
// Para acrescentar um caso, inclua um item nesta lista.
const CASOS = [
  {
    nome: "Rinomodelação",
    texto: "Preenchimento com ácido hialurônico no nariz.",
    antes: narizAntes, depois: narizDepois, largura: 540, altura: 675,
    foto: "Perfil da paciente",
  },
  {
    nome: "Preenchimento facial",
    texto: "6 ml de ácido hialurônico, distribuídos em diferentes pontos do rosto.",
    antes: rostoAntes, depois: rostoDepois, largura: 470, altura: 588,
    foto: "Rosto da paciente, de frente",
  },
];

export default function Casos() {
  const trilho = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);
  const [fim, setFim] = useState(false);

  function medir() {
    const t = trilho.current;
    if (!t) return;
    const [primeiro, segundo] = Array.from(t.children) as HTMLElement[];
    const passo = segundo ? segundo.offsetLeft - primeiro.offsetLeft : 1;
    const chegou = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    setFim(chegou);
    setAtual(chegou && t.scrollLeft > 4 ? CASOS.length - 1 : Math.round(t.scrollLeft / passo));
  }

  useEffect(() => {
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  function passar(direcao: 1 | -1) {
    const t = trilho.current;
    const alvo = t?.children[atual + direcao] as HTMLElement | undefined;
    if (!t || !alvo) return;
    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: alvo.offsetLeft - (t.children[0] as HTMLElement).offsetLeft, behavior: calmo ? "auto" : "smooth" });
  }

  return (
    <section id="casos" className="casos">
      <div className="casos-topo">
        <h2>Antes e depois</h2>
        <p>Cada caso é avaliado individualmente, e o resultado varia de pessoa para pessoa.</p>
        <div className="setas" hidden={atual === 0 && fim}>
          <button type="button" aria-label="Caso anterior" disabled={atual === 0} onClick={() => passar(-1)}><Seta para="M15 5l-7 7 7 7" /></button>
          <button type="button" aria-label="Próximo caso" disabled={fim} onClick={() => passar(1)}><Seta para="M9 5l7 7-7 7" /></button>
        </div>
      </div>
      <ul className="trilho" ref={trilho} onScroll={medir} tabIndex={0} aria-label="Casos, passe para o lado">
        {CASOS.map((c) => (
          <li key={c.nome}>
            <h3>{c.nome}</h3>
            <p>{c.texto}</p>
            <div className="par">
              <figure>
                <img src={c.antes} alt={`${c.foto}, antes`} width={c.largura} height={c.altura} loading="lazy" draggable={false} />
                <figcaption>Antes</figcaption>
              </figure>
              <figure>
                <img src={c.depois} alt={`${c.foto}, depois`} width={c.largura} height={c.altura} loading="lazy" draggable={false} />
                <figcaption>Depois</figcaption>
              </figure>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Seta({ para }: { para: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={para} /></svg>
  );
}
