import rostoAntes from "@/assets/caso-rosto-antes.webp";
import rostoDepois from "@/assets/caso-rosto-depois.webp";
import narizAntes from "@/assets/caso-nariz-antes.webp";
import narizDepois from "@/assets/caso-nariz-depois.webp";
import { CRO } from "@/dados";

// Fotos publicadas pela própria Dra. Meiryanne no Instagram, sem retoque.
// Res. CFO 196/2019: só casos dela, com autorização escrita do paciente, nome e CRO junto das fotos,
// sem imagem do procedimento em andamento e sem promessa de resultado.
// Para acrescentar um caso, inclua um item nesta lista.
const CASOS = [
  {
    nome: "Rinomodelação",
    texto: "Preenchimento com ácido hialurônico no nariz.",
    antes: narizAntes, depois: narizDepois, largura: 897, altura: 1198,
    foto: "Perfil da paciente",
  },
  {
    nome: "Preenchimento facial",
    texto: "6 ml de ácido hialurônico, distribuídos em diferentes pontos do rosto.",
    antes: rostoAntes, depois: rostoDepois, largura: 538, altura: 790,
    foto: "Rosto da paciente, de frente",
  },
];

export default function Casos() {
  return (
    <section id="casos" className="casos">
      <h2>Antes e depois</h2>
      <p>Pacientes da Dra. Meiryanne Pinheiro, cirurgiã-dentista, {CRO}. Cada caso é avaliado individualmente, e o resultado varia de pessoa para pessoa.</p>
      <div className="casos-lista">
        {CASOS.map((c) => (
          <article key={c.nome}>
            <div className="par">
              <figure>
                <img src={c.antes} alt={`${c.foto}, antes`} width={c.largura} height={c.altura} loading="lazy" />
                <figcaption>Antes</figcaption>
              </figure>
              <figure>
                <img src={c.depois} alt={`${c.foto}, depois`} width={c.largura} height={c.altura} loading="lazy" />
                <figcaption>Depois</figcaption>
              </figure>
            </div>
            <div className="caso-texto">
              <h3>{c.nome}</h3>
              <p>{c.texto}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
