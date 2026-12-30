import logo from "@/assets/logo-escuro.webp";
import sala600 from "@/assets/sala-600.webp";
import sala880 from "@/assets/sala-880.webp";
import retrato720 from "@/assets/retrato-720.webp";
import Insta from "./Insta";
import { CIDADES, CRO, MAPA, ROSTO, SORRISO, TELEFONE, whatsapp, type Item } from "@/dados";

function Lista({ titulo, itens }: { titulo: string; itens: Item[] }) {
  return (
    <div>
      <h3>{titulo}</h3>
      {itens.map((i) => (
        <details key={i.nome}>
          <summary>{i.nome}</summary>
          <p>{i.explicacao}</p>
        </details>
      ))}
    </div>
  );
}

export default function B() {
  return (
    <>
      <header>
        <img src={logo} alt="Dra. Meiryanne Pinheiro" width={640} height={159} />
        <nav aria-label="Seções">
          <a href="#tratamentos">Tratamentos</a>
          <a href="#consulta">A consulta</a>
          <a href="#enderecos">Endereços</a>
        </nav>
        <Insta />
        <a className="botao" href={whatsapp()} target="_blank" rel="noopener">Agendar</a>
      </header>
      <main>
        <section className="abertura">
          <div>
            <h1>Harmonização facial e odontologia sem exageros</h1>
            <p>Consultas com a Dra. Meiryanne Pinheiro, cirurgiã-dentista, em Arcoverde, Caruaru e Camaragibe.</p>
            <div className="acoes">
              <a className="botao grande" href={whatsapp()} target="_blank" rel="noopener">Agendar pelo WhatsApp</a>
              <Insta texto="Ver no Instagram" />
            </div>
            <small>{CRO}. Atendimento com hora marcada.</small>
          </div>
          <img src={sala880} srcSet={`${sala600} 600w, ${sala880} 880w`} sizes="(max-width: 799px) 100vw, 45vw" alt="Dra. Meiryanne no consultório, de vestido vinho" width={880} height={908} fetchPriority="high" />
        </section>

        <section id="tratamentos" className="tratamentos">
          <h2>Tratamentos</h2>
          <p>Toque em um nome para ver o que é.</p>
          <div className="listas">
            <Lista titulo="Rosto" itens={ROSTO} />
            <Lista titulo="Dentes" itens={SORRISO} />
          </div>
        </section>

        <section id="consulta" className="consulta">
          <img src={retrato720} alt="Retrato da Dra. Meiryanne Pinheiro" width={720} height={981} loading="lazy" />
          <div>
            <h2>Como é a primeira consulta</h2>
            <dl>
              <dt>Ela escuta</dt><dd>O que incomoda você e como você se percebe hoje.</dd>
              <dt>Depois avalia</dt><dd>Estrutura, proporção e qualidade da pele. Nos dentes, o que precisa ser tratado.</dd>
              <dt>E planeja com você</dt><dd>Considerando sua anatomia, idade, genética e rotina. É a hora de perguntar sobre riscos, duração e cuidados.</dd>
            </dl>
          </div>
        </section>

        <section id="enderecos" className="enderecos">
          <h2>Onde você quer ser atendido?</h2>
          <ul>
            {CIDADES.map((c) => (
              <li key={c.nome}>
                <h3>{c.nome}</h3>
                {c.endereco ? <p>{c.endereco}<br /><a href={MAPA} target="_blank" rel="noopener">Abrir no mapa</a></p> : <p>Endereço informado ao agendar</p>}
                <a className="botao" href={whatsapp(c.nome)} target="_blank" rel="noopener">Agendar em {c.nome}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer>
        <p>Meiryanne Pinheiro, cirurgiã-dentista, {CRO}</p>
        <p>WhatsApp {TELEFONE}</p>
        <Insta texto="@drameiryannepinheiro" />
        <p className="credito">Desenvolvido por <a href="https://www.instagram.com/winicius.dev/" target="_blank" rel="noopener">Winicius.dev</a></p>
      </footer>
      <a className="fixo botao" href={whatsapp()} target="_blank" rel="noopener">Agendar pelo WhatsApp</a>
    </>
  );
}
