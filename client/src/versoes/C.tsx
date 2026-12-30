import logoClaro from "@/assets/logo-claro.webp";
import perfil640 from "@/assets/perfil-640.webp";
import perfil1600 from "@/assets/perfil-1600.webp";
import consultorio from "@/assets/consultorio-988.webp";
import Insta from "./Insta";
import { CIDADES, CRO, MAPA, ROSTO, SORRISO, whatsapp } from "@/dados";

export default function C() {
  return (
    <div className="dupla">
      <div className="retrato">
        <img src={perfil1600} srcSet={`${perfil640} 640w, ${perfil1600} 1600w`} sizes="(max-width: 899px) 100vw, 46vw" alt="Retrato em preto e branco da Dra. Meiryanne Pinheiro" width={1600} height={2000} fetchPriority="high" />
        <img className="logo" src={logoClaro} alt="Dra. Meiryanne Pinheiro" width={640} height={159} />
      </div>
      <div className="coluna">
        <main>
          <section className="inicio">
            <h1>Harmonização e odontologia sem exageros</h1>
            <p>Sou a Dra. Meiryanne Pinheiro, cirurgiã-dentista. Atendo em Arcoverde, Caruaru e Camaragibe.</p>
            <div className="acoes">
              <a className="botao" href={whatsapp()} target="_blank" rel="noopener">Agendar pelo WhatsApp</a>
              <Insta texto="Ver no Instagram" />
            </div>
            <p className="cro">{CRO}</p>
          </section>

          <section>
            <h2>Como eu trabalho</h2>
            <p>“Minha trajetória sempre esteve ligada à estética, primeiro no sorriso, e hoje na face como um todo.”</p>
            <p>“Meu trabalho começa na escuta. Não acredito em excessos. Acredito em planejamento, em respeitar anatomia, idade, genética e estilo de vida.”</p>
            <img src={consultorio} alt="Dra. Meiryanne no consultório, com os certificados na parede" width={988} height={888} loading="lazy" />
          </section>

          <section>
            <h2>Harmonização</h2>
            <ul className="lista">{ROSTO.map((i) => <li key={i.nome}><b>{i.nome}</b><span>{i.explicacao}</span></li>)}</ul>
            <p>Na avaliação, pergunte sobre indicação, riscos, duração e cuidados.</p>
          </section>

          <section>
            <h2>Odontologia</h2>
            <ul className="lista">{SORRISO.map((i) => <li key={i.nome}><b>{i.nome}</b><span>{i.explicacao}</span></li>)}</ul>
          </section>

          <section>
            <h2>Marque sua consulta</h2>
            <ul className="cidades">
              {CIDADES.map((c) => (
                <li key={c.nome}>
                  <a href={whatsapp(c.nome)} target="_blank" rel="noopener">{c.nome}<span>Agendar no WhatsApp</span></a>
                  {c.endereco && <p>{c.endereco}. <a href={MAPA} target="_blank" rel="noopener">Ver&nbsp;no&nbsp;mapa</a></p>}
                </li>
              ))}
            </ul>
          </section>
        </main>
        <footer>
          <p>Meiryanne Pinheiro, cirurgiã-dentista, {CRO}</p>
          <Insta texto="@drameiryannepinheiro" />
          <p className="credito">Desenvolvido por <a href="https://www.instagram.com/winicius.dev/" target="_blank" rel="noopener">Winicius.dev</a></p>
      </footer>
      </div>
    </div>
  );
}
