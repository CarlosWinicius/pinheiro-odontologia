import logoEscuro from "@/assets/logo-escuro.webp";
import logoClaro from "@/assets/logo-claro.webp";
import retrato720 from "@/assets/retrato-720.webp";
import retrato1280 from "@/assets/retrato-1280.webp";
import retratoPerto from "@/assets/retrato-perto-780.webp";
import frente640 from "@/assets/frente-640.webp";
import frente1200 from "@/assets/frente-1200.webp";
import perfil640 from "@/assets/perfil-640.webp";
import perfil1200 from "@/assets/perfil-1200.webp";
import Chat from "@/Chat";
import {
  CIDADES,
  CRO,
  DENTES,
  HARMONIZACAO,
  INSTAGRAM,
  LINK_AGENDAR,
  MOSTRAR_CHAT,
  MOSTRAR_HARMONIZACAO,
} from "@/conteudo";

function Agendar({ claro = false }: { claro?: boolean }) {
  return (
    <a
      className={claro ? "botao botao-claro" : "botao"}
      href={LINK_AGENDAR}
      target="_blank"
      rel="noopener noreferrer"
    >
      Agendar pelo WhatsApp
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="topo">
        <a href="./" className="topo-logo">
          <img src={logoEscuro} alt="Dra. Meiryanne Pinheiro" width={640} height={159} />
        </a>
        <nav aria-label="Seções da página">
          <a href="#tratamentos">Tratamentos</a>
          <a href="#sobre">A dentista</a>
          <a href="#cidades">Cidades</a>
        </nav>
      </header>

      <main id="conteudo">
        <section className="abertura">
          <picture className="abertura-foto">
            <source media="(max-width: 799px)" srcSet={retratoPerto} />
            <img
              src={retrato1280}
              srcSet={`${retrato720} 720w, ${retrato1280} 1280w`}
              sizes="50vw"
              alt="Dra. Meiryanne Pinheiro, de blazer claro, olhando para a câmera"
              width={1280}
              height={1744}
              fetchPriority="high"
            />
          </picture>
          <div className="abertura-texto">
            <h1>
              {MOSTRAR_HARMONIZACAO
                ? "Odontologia e harmonização facial sem exageros"
                : "Odontologia sem exageros"}
            </h1>
            <p>
              Dra. Meiryanne Pinheiro é cirurgiã-dentista e atende com hora marcada em
              Arcoverde, Caruaru e Camaragibe.
            </p>
            <Agendar />
            <p className="registro">{CRO}</p>
          </div>
        </section>

        <section id="tratamentos" className="dentes">
          <h2>O que trouxe você aqui?</h2>
          <div className="situacoes">
            {DENTES.map(({ situacao, tratamentos }) => (
              <div className="situacao" key={situacao}>
                <h3>{situacao}</h3>
                <dl>
                  {tratamentos.map(({ nome, explicacao }) => (
                    <div key={nome}>
                      <dt>{nome}</dt>
                      <dd>{explicacao}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        {MOSTRAR_HARMONIZACAO && (
          <section className="harmonizacao">
            <img
              src={frente1200}
              srcSet={`${frente640} 640w, ${frente1200} 1200w`}
              sizes="(max-width: 799px) 100vw, 45vw"
              alt="Retrato de frente da Dra. Meiryanne"
              width={1200}
              height={1526}
              loading="lazy"
            />
            <div>
              <h2>Na harmonização, menos é mais</h2>
              <p>
                A Dra. Meiryanne trabalha com mudanças discretas, que respeitam a anatomia
                de cada rosto.
              </p>
              <ul>
                {HARMONIZACAO.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="aviso">
                Na avaliação, pergunte sobre indicação, riscos, duração e cuidados depois do
                procedimento.
              </p>
              <Agendar claro />
            </div>
          </section>
        )}

        <section id="sobre" className="sobre">
          <div>
            <h2>Meiryanne Pinheiro</h2>
            <p>
              Cirurgiã-dentista registrada no Conselho Regional de Odontologia de Pernambuco,{" "}
              {CRO}.
            </p>
            <p>
              Do siso à prótese, ela procura o equilíbrio entre estética e função: o dente
              precisa ficar bonito e também mastigar bem.
            </p>
            <a className="link" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              @drameiryannepinheiro no Instagram
            </a>
          </div>
          <img
            src={perfil1200}
            srcSet={`${perfil640} 640w, ${perfil1200} 1200w`}
            sizes="(max-width: 799px) 88vw, 40vw"
            alt="Retrato em preto e branco da Dra. Meiryanne Pinheiro, de perfil para a câmera"
            width={1200}
            height={1500}
            loading="lazy"
          />
        </section>

        <section id="cidades" className="cidades">
          <h2>Onde ela atende</h2>
          <ul>
            {CIDADES.map((cidade) => (
              <li key={cidade}>{cidade}</li>
            ))}
          </ul>
          <div>
            <p>
              O atendimento é só com hora marcada. Na mensagem, diga em qual cidade você quer
              ser atendido.
            </p>
            <Agendar />
          </div>
        </section>
      </main>

      <footer className="rodape">
        <img src={logoClaro} alt="" width={640} height={159} loading="lazy" />
        <p>
          Meiryanne Pinheiro
          <br />
          Cirurgiã-dentista, {CRO}
        </p>
        {MOSTRAR_CHAT && <Chat />}
      </footer>

    </>
  );
}
