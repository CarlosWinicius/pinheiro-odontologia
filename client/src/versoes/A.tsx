import logo from "@/assets/logo-escuro.webp";
import logoClaro from "@/assets/logo-claro.webp";
import abertura1600 from "@/assets/abertura-1600.webp";
import abertura2600 from "@/assets/abertura-2600.webp";
import aberturaCelular from "@/assets/abertura-celular-900.webp";
import consultorio from "@/assets/consultorio-988.webp";
import Casos from "./Casos";
import Credito from "./Credito";
import Insta from "./Insta";
import { CIDADES, CRO, INSTAGRAM, MAPA, ROSTO, SORRISO, whatsapp } from "@/dados";

export default function A() {
  return (
    <>
      <header>
        <img src={logo} alt="Dra. Meiryanne Pinheiro" width={640} height={159} />
        <nav aria-label="Seções">
          <a href="#rosto">Harmonização</a>
          <a href="#casos">Antes e depois</a>
          <a href="#sorriso">Odontologia</a>
          <a href="#onde">Onde atende</a>
        </nav>
        <Insta />
      </header>
      <main>
        <section className="capa">
          <picture>
            <source media="(max-width: 899px)" srcSet={aberturaCelular} />
            <img src={abertura2600} srcSet={`${abertura1600} 1600w, ${abertura2600} 2600w`} sizes="100vw" alt="Dra. Meiryanne Pinheiro sentada, de blazer bege" width={2600} height={1398} fetchPriority="high" />
          </picture>
          <div className="capa-texto">
            <h1><strong>Dra. Meiryanne Pinheiro</strong> <em>Harmonização facial</em> <span>e odontologia sem exageros</span></h1>
            <p>Cirurgiã-dentista em Arcoverde, Caruaru e Camaragibe. {CRO}.</p>
            <div className="acoes">
              <a className="botao" href={whatsapp()} target="_blank" rel="noopener">Agendar pelo WhatsApp</a>
              <Insta texto="Ver no Instagram" />
            </div>
          </div>
        </section>

        <section className="escuta">
          <img src={consultorio} alt="Dra. Meiryanne no consultório, com os certificados na parede" width={988} height={888} loading="lazy" />
          <div>
            <h2>“Meu trabalho começa na escuta.”</h2>
            <p>“Eu avalio estrutura, proporção, qualidade de pele e, principalmente, como aquela paciente se percebe. Não acredito em excessos. Acredito em planejamento, em respeitar anatomia, idade, genética e estilo de vida.”</p>
            <a className="link" href={INSTAGRAM} target="_blank" rel="noopener">Dra. Meiryanne, no Instagram</a>
          </div>
        </section>

        <section id="rosto" className="rosto">
          <h2>Para o rosto</h2>
          <ul>{ROSTO.map((i) => <li key={i.nome}><b>{i.nome}</b><span>{i.explicacao}</span></li>)}</ul>
          <p>Indicação, riscos, duração e cuidados são conversados na avaliação.</p>
        </section>

        <Casos />

        <section id="sorriso" className="sorriso">
          <h2>Para o sorriso</h2>
          <ul>{SORRISO.map((i) => <li key={i.nome}><b>{i.nome}</b><span>{i.explicacao}</span></li>)}</ul>
        </section>

        <section id="onde" className="onde">
          <h2>Agende na sua cidade</h2>
          <ul>
            {CIDADES.map((c) => (
              <li key={c.nome}>
                <h3>{c.nome}</h3>
                {c.endereco ? <p>{c.endereco}. <a href={MAPA} target="_blank" rel="noopener">Ver&nbsp;no&nbsp;mapa</a></p> : <p>Peça o endereço pelo WhatsApp.</p>}
                <a className="botao" href={whatsapp(c.nome)} target="_blank" rel="noopener">Agendar em {c.nome}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer>
        <img src={logoClaro} alt="" width={640} height={159} loading="lazy" />
        <p>Meiryanne Pinheiro, cirurgiã-dentista, {CRO}</p>
        <Insta texto="@drameiryannepinheiro" />
        <Credito />
      </footer>
    </>
  );
}
