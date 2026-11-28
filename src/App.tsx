import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import {
  ArrowRight,
  Check,
  FileText,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Scale,
  SearchCheck,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "./components/ThemeProvider";
import type { Theme } from "./components/ThemeProvider";
import portrait from "./assets/v31/hero-portrait.webp";
import galleryOne from "./assets/v31/gallery-1.jpg";
import galleryTwo from "./assets/v31/gallery-2.jpg";
import symbol from "./assets/v31/brand-symbol.png";
import footerLogo from "./assets/v31/footer-logo.png";

const whatsapp = "https://wa.me/5546991061375";
const telephone = "tel:+5546991061375";
const email = "mailto:saantosrafael1@gmail.com";
const instagram = "https://www.instagram.com/rafaaell.santos/";
const maps =
  "https://www.google.com/maps/search/?api=1&query=Rua%20Pedro%20Ramires%20de%20Mello%2021%20Pato%20Branco%20PR";
const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const navigation = [
  ["/", "Início"],
  ["/atuacao", "Atuação"],
  ["/orientacoes", "Orientações"],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
] as const;
const areas = [
  {
    title: "Prisão em flagrante",
    summary: "Flagrantes, audiências de custódia e medidas urgentes.",
    detail:
      "Atuação em flagrantes, audiências de custódia, diligências policiais e medidas protetivas, conforme as circunstâncias de cada caso.",
    Icon: ShieldCheck,
  },
  {
    title: "Processos e recursos",
    summary: "Inquéritos, ações penais, Tribunal do Júri e recursos.",
    detail:
      "Acompanhamento de inquéritos e ações penais, elaboração de teses defensivas, sustentações orais e atuação em plenário do júri.",
    Icon: FileText,
  },
  {
    title: "Habeas corpus",
    summary: "Medidas jurídicas de proteção à liberdade de locomoção.",
    detail:
      "Análise de medidas e recursos relacionados à proteção de direitos e liberdades individuais, conforme a situação processual.",
    Icon: SearchCheck,
  },
  {
    title: "Acordos e estratégias",
    summary: "Análise de acordos e alternativas jurídicas cabíveis.",
    detail:
      "Acordos de não persecução penal, colaborações, transações e estratégias extrajudiciais, quando cabíveis.",
    Icon: Scale,
  },
];

function WhatsAppLink({
  children = "Falar no WhatsApp",
  small = false,
}: {
  children?: React.ReactNode;
  small?: boolean;
}) {
  return (
    <a
      className={`btn primary${small ? " small" : ""}`}
      href={whatsapp}
      {...external}
    >
      <MessageCircle aria-hidden="true" />
      {children}
    </a>
  );
}
function CallLink() {
  return (
    <a className="btn" href={telephone}>
      <Phone aria-hidden="true" />
      Ligar
    </a>
  );
}
function TextLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link className="text-link" to={to}>
      {children}
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}
function AreaList({ home = false }: { home?: boolean }) {
  return (
    <div className="area-list">
      {areas.map(({ title, summary, detail, Icon }, index) => (
        <details className="area-item" key={title}>
          <summary>
            <span className="num" aria-hidden="true">
              {home ? <Icon /> : `0${index + 1}`}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{summary}</p>
            </div>
            <Plus aria-hidden="true" />
          </summary>
          <div className="area-detail">
            <p>{detail}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
function PageHeader({
  crumb,
  label,
  title,
  lead,
}: {
  crumb: string;
  label?: string;
  title: string;
  lead?: string;
}) {
  return (
    <>
      <div className="crumb">
        <Link to="/">Início</Link>
        <span aria-hidden="true">/</span>
        {crumb}
      </div>
      {label && <p className="label">{label}</p>}
      <h1 tabIndex={-1}>{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
    </>
  );
}
function ContactPanel({ urgent = false }: { urgent?: boolean }) {
  return (
    <aside className="contact-panel">
      <h2>{urgent ? "Canais de atendimento" : "Contato profissional"}</h2>
      <p>
        {urgent
          ? "Rafael Santos · OAB/PR 94.997"
          : "Consulte os canais de atendimento do escritório."}
      </p>
      {urgent ? (
        <>
          <WhatsAppLink />
          <CallLink />
          <p>
            Evite encaminhar documentos confidenciais antes de receber
            orientação sobre o canal adequado.
          </p>
        </>
      ) : (
        <>
          <Link className="btn primary" to="/contato">
            Ver canais de contato
          </Link>
          <TextLink to="/orientacoes">Orientações em caso de prisão</TextLink>
        </>
      )}
    </aside>
  );
}

function Home() {
  return (
    <div id="home">
      <section className="hero" aria-labelledby="home-title">
        <div className="wrap hero-layout">
          <div className="hero-main">
            <div className="hero-intro">
              <p className="label">Direito Penal e Processual Penal</p>
              <h1 id="home-title" tabIndex={-1}>
                Dr. Rafael Santos
              </h1>
              <p className="identity">
                <strong>Advogado</strong>
                <span className="identity-dot" aria-hidden="true">
                  {" "}
                  ·{" "}
                </span>
                OAB/PR 94.997
              </p>
            </div>
            <div className="hero-summary">
              <h2>Defesa técnica com humanidade.</h2>
              <p>
                Atuação em flagrantes, audiências de custódia, habeas corpus,
                investigações e recursos.
              </p>
            </div>
            <div className="hero-cta">
              <WhatsAppLink />
              <CallLink />
            </div>
            <p className="location">
              <MapPin aria-hidden="true" />
              Pato Branco, PR · Atuação nacional
            </p>
          </div>
          <figure className="hero-image">
            <img
              src={portrait}
              alt="Rafael Santos em atuação profissional no plenário"
              width="490"
              height="695"
            />
          </figure>
        </div>
      </section>
      <section className="quick" aria-labelledby="quick-title">
        <div className="wrap">
          <Link className="quick-inner" to="/orientacoes">
            <span className="quick-icon">
              <ShieldCheck aria-hidden="true" />
            </span>
            <div>
              <h2 id="quick-title">O que fazer em caso de prisão?</h2>
              <p>Orientações iniciais para a pessoa presa e seus familiares.</p>
            </div>
            <span className="quick-action">
              <span>Ver orientações</span>
              <ArrowRight aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
      <section className="section home-areas" aria-labelledby="areas-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="areas-title">Áreas de atuação</h2>
            <p>
              Defesa e acompanhamento jurídico, de acordo com as circunstâncias
              de cada caso.
            </p>
          </div>
          <AreaList home />
          <TextLink to="/atuacao">Conheça as áreas de atuação</TextLink>
        </div>
      </section>
      <section className="institutional-band" aria-labelledby="band-title">
        <div className="wrap band-inner">
          <p className="label">Defesa de direitos e liberdades</p>
          <h2 id="band-title">
            Estratégia, técnica e compromisso em cada caso.
          </h2>
          <p>
            Atuação responsável, com análise individualizada e respeito às
            garantias legais.
          </p>
          <span className="band-rule" aria-hidden="true" />
        </div>
      </section>
      <section className="section home-closing" aria-label="Sobre e contato">
        <div className="wrap closing-grid">
          <div className="closing-about">
            <h2>Sobre o advogado</h2>
            <p>
              Minha atuação abrange o Direito Penal e Processual Penal. Prezo
              pela comunicação clara, pela análise individualizada e pelo
              respeito às garantias legais.
            </p>
            <TextLink to="/sobre">Conheça Rafael Santos</TextLink>
          </div>
          <div className="closing-contact">
            <h2>Fale conosco</h2>
            <p>Atendimento presencial em Pato Branco e atuação nacional.</p>
            <div className="contact-buttons">
              <WhatsAppLink />
              <CallLink />
              <TextLink to="/contato">Todos os canais e endereço</TextLink>
            </div>
          </div>
          <ul className="closing-facts">
            <li>
              <Check aria-hidden="true" />
              Atuação em plenário e audiências
            </li>
            <li>
              <ShieldCheck aria-hidden="true" />
              Ética e sigilo profissional
            </li>
            <li>
              <MapPin aria-hidden="true" />
              Pato Branco, PR · Atuação nacional
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function Atuacao() {
  return (
    <section className="page">
      <div className="wrap">
        <PageHeader
          crumb="Atuação"
          label="Direito penal e processual penal"
          title="Atuação criminal"
          lead="Defesa técnica e acompanhamento jurídico nas diferentes etapas do processo penal."
        />
        <div className="page-layout">
          <div>
            <AreaList />
            <p className="note">
              As informações têm caráter geral e não substituem a análise
              individualizada de cada caso.
            </p>
          </div>
          <ContactPanel />
        </div>
      </div>
    </section>
  );
}
function Orientacoes() {
  const steps = [
    [
      "Procure assistência jurídica",
      "Busque orientação de um advogado ou da Defensoria Pública. Informe onde a pessoa está custodiada, se souber.",
    ],
    [
      "Direito ao silêncio",
      "A pessoa presa tem direito ao silêncio e à assistência jurídica. Procure orientação antes de prestar declarações sobre os fatos.",
    ],
    [
      "Reúna informações básicas",
      "Identifique o local da prisão, horários e documentos relevantes. Preserve as informações disponíveis sem expor o caso publicamente.",
    ],
  ];
  return (
    <section className="page">
      <div className="wrap">
        <PageHeader
          crumb="Orientações"
          label="Informação jurídica"
          title="O que fazer em caso de prisão?"
          lead="Orientações iniciais para a pessoa presa e seus familiares."
        />
        <div className="page-layout">
          <div>
            <ol className="steps">
              {steps.map(([title, copy]) => (
                <li key={title}>
                  <div>
                    <h2>{title}</h2>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="note">
              Estas informações são gerais e não constituem orientação jurídica
              individualizada. Não há garantia de atendimento imediato pelos
              canais do escritório.
            </p>
          </div>
          <ContactPanel urgent />
        </div>
      </div>
    </section>
  );
}
function Sobre({
  onPhoto,
}: {
  onPhoto: (src: string, alt: string, trigger: HTMLElement) => void;
}) {
  const photos = [
    {
      src: galleryOne,
      alt: "Rafael Santos em plenário",
      caption: "Atuação em plenário",
      label: "Ampliar fotografia em plenário",
    },
    {
      src: galleryTwo,
      alt: "Rafael Santos durante atuação profissional",
      caption: "Atuação profissional",
      label: "Ampliar fotografia de atuação profissional",
    },
  ];
  return (
    <section className="page">
      <div className="wrap">
        <PageHeader
          crumb="Sobre"
          label="O profissional"
          title="Rafael Santos"
          lead="Advogado criminalista · OAB/PR 94.997"
        />
        <div className="page-layout">
          <article className="prose">
            <h2>Quem sou</h2>
            <p>
              Atuo na defesa criminal, com dedicação à proteção das liberdades
              individuais e ao devido processo legal. Minha prática combina
              técnica, estratégia e atendimento humanizado.
            </p>
            <p>
              Minha atuação abrange flagrantes, audiências de custódia,
              inquéritos, ações penais, Tribunal do Júri e recursos.
            </p>
            <h2>Princípios da atuação</h2>
            <ul className="facts">
              <li>
                <Check aria-hidden="true" />
                Análise individualizada do caso
              </li>
              <li>
                <Check aria-hidden="true" />
                Comunicação clara
              </li>
              <li>
                <Check aria-hidden="true" />
                Ética e sigilo profissional
              </li>
              <li>
                <Check aria-hidden="true" />
                Atuação nacional
              </li>
            </ul>
            <TextLink to="/contato">Canais de contato</TextLink>
          </article>
          <figure
            className="about-photo"
            style={{ aspectRatio: ".9", maxHeight: 400 }}
          >
            <img
              src={portrait}
              alt="Rafael Santos em atuação profissional"
              width="490"
              height="695"
            />
          </figure>
        </div>
        <div className="section">
          <h2>Em atuação</h2>
          <div className="gallery">
            {photos.map((photo) => (
              <figure key={photo.src}>
                <button
                  type="button"
                  aria-label={photo.label}
                  onClick={(event) =>
                    onPhoto(photo.src, photo.alt, event.currentTarget)
                  }
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width="1200"
                    height="1600"
                    loading="lazy"
                  />
                </button>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function Contato() {
  const channels = [
    {
      href: whatsapp,
      title: "WhatsApp",
      value: "(46) 99106-1375",
      Icon: MessageCircle,
      outside: true,
    },
    {
      href: telephone,
      title: "Telefone",
      value: "(46) 99106-1375",
      Icon: Phone,
    },
    {
      href: email,
      title: "E-mail",
      value: "saantosrafael1@gmail.com",
      Icon: FileText,
    },
    {
      href: instagram,
      title: "Instagram",
      value: "@rafaaell.santos",
      Icon: ArrowRight,
      outside: true,
    },
  ];
  return (
    <section className="page">
      <div className="wrap">
        <PageHeader
          crumb="Contato"
          label="Atendimento"
          title="Contato"
          lead="Canais de contato profissional e endereço do escritório."
        />
        <div className="page-layout">
          <div className="channel-list">
            {channels.map(({ href, title, value, Icon, outside }) => (
              <a key={title} href={href} {...(outside ? external : {})}>
                <Icon aria-hidden="true" />
                <span>
                  <strong>{title}</strong>
                  <small>{value}</small>
                </span>
                <ArrowRight aria-hidden="true" />
              </a>
            ))}
          </div>
          <aside className="contact-panel">
            <h2>Escritório</h2>
            <p>
              Rua Pedro Ramires de Mello, 21 · Sobreloja 02
              <br />
              Centro · CEP 85501-250
              <br />
              Pato Branco, Paraná
            </p>
            <a className="btn" href={maps} {...external}>
              Abrir localização
            </a>
            <p>
              Evite enviar documentos confidenciais antes de receber orientação
              sobre o canal apropriado.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function LegalPage({
  kind,
  onAppearance,
}: {
  kind: "privacy" | "cookies" | "terms";
  onAppearance: (trigger: HTMLElement) => void;
}) {
  if (kind === "privacy")
    return (
      <section className="page">
        <div className="wrap prose">
          <PageHeader crumb="Privacidade" title="Política de Privacidade" />
          <p className="note">
            Minuta para homologação. Descreve o protótipo e pontos a confirmar
            antes da publicação.
          </p>
          <h2>1. Responsável e contato</h2>
          <p>
            Rafael Santos, advogado, OAB/PR 94.997. Canal de contato:{" "}
            <a href={email}>saantosrafael1@gmail.com</a>.
          </p>
          <h2>2. Funcionamento deste protótipo</h2>
          <p>
            Não há formulários, analytics, rastreadores ou geolocalização. A
            preferência de aparência pode ser registrada localmente no
            navegador.
          </p>
          <h2>3. Contato profissional</h2>
          <p>
            Ao acessar WhatsApp, telefone, e-mail, Instagram ou mapas, você usa
            canais externos, sujeitos a suas próprias condições. Os dados
            fornecidos para atendimento podem ser tratados conforme a finalidade
            e a base legal aplicável, incluindo diligências preliminares,
            prestação de serviços e obrigações legais. Evite enviar documentos
            confidenciais antes de orientação sobre o canal adequado.
          </p>
          <h2>4. Direitos do titular</h2>
          <p>
            Nos termos da LGPD, podem ser solicitados confirmação e acesso,
            correção, informações sobre compartilhamento, eliminação e demais
            direitos aplicáveis, observadas as hipóteses legais e o sigilo
            profissional. Solicitações podem ser encaminhadas ao contato
            indicado; também é possível apresentar petição à ANPD.
          </p>
          <h2>5. Pendências para a publicação</h2>
          <p>
            Confirmar o controlador, canal responsável, operadores, hospedagem,
            registros de acesso, finalidades, bases legais, retenção, medidas de
            segurança e eventuais transferências internacionais. A política
            definitiva deve refletir as operações reais e receber data de
            vigência após aprovação.
          </p>
          <TextLink to="/politica-de-cookies">Política de Cookies</TextLink>
        </div>
      </section>
    );
  if (kind === "cookies")
    return (
      <section className="page">
        <div className="wrap prose">
          <PageHeader crumb="Cookies" title="Política de Cookies" />
          <p className="note">
            Minuta de homologação; limitada ao funcionamento deste protótipo.
          </p>
          <h2>1. Armazenamento no navegador</h2>
          <p>
            Este site não instala cookies de publicidade ou analytics. A
            preferência de aparência é armazenada na chave{" "}
            <code>rs-v3-theme</code> somente quando o visitante a escolhe.
          </p>
          <h2>2. Gerenciamento</h2>
          <p>
            É possível alterar a preferência ou restaurar o padrão do sistema,
            removendo a chave local.
          </p>
          <button
            className="btn"
            type="button"
            onClick={(event) => onAppearance(event.currentTarget)}
          >
            Preferências de aparência
          </button>
          <h2>3. Versão publicada</h2>
          <p>
            Antes da publicação, deve-se verificar o armazenamento e os serviços
            efetivamente utilizados, inclusive hospedagem e métricas. Caso haja
            recursos opcionais que dependam de consentimento, a escolha deve ser
            livre, informada e revogável.
          </p>
        </div>
      </section>
    );
  return (
    <section className="page">
      <div className="wrap prose">
        <PageHeader crumb="Termos" title="Termos de Uso" />
        <p className="note">
          Minuta para aprovação do advogado responsável; vigência a definir.
        </p>
        <h2>1. Finalidade</h2>
        <p>
          O conteúdo é institucional e informativo. Não constitui consulta
          jurídica individualizada nem promessa de resultado.
        </p>
        <h2>2. Contato</h2>
        <p>
          O acesso ao site ou envio de mensagem não implica contratação
          automática ou garantia de atendimento imediato.
        </p>
        <h2>3. Propriedade intelectual e uso adequado</h2>
        <p>
          Textos, marca e imagens são protegidos pela legislação aplicável,
          respeitadas as hipóteses legais de utilização. Não utilize o site para
          fins ilícitos ou interferência indevida em seu funcionamento.
        </p>
        <h2>4. Serviços externos</h2>
        <p>
          Os links externos estão sujeitos a suas próprias condições. Consulte a{" "}
          <Link to="/politica-de-privacidade">Política de Privacidade</Link> e a{" "}
          <Link to="/politica-de-cookies">Política de Cookies</Link>.
        </p>
      </div>
    </section>
  );
}
function NotFound() {
  return (
    <section className="page">
      <div className="wrap prose">
        <h1 tabIndex={-1}>Página não encontrada</h1>
        <p>O conteúdo solicitado não está disponível nesta proposta.</p>
        <Link className="btn primary" to="/">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
function Footer({
  onAppearance,
}: {
  onAppearance: (trigger: HTMLElement) => void;
}) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="Rafael Santos, início">
              <img
                className="footer-logo"
                src={footerLogo}
                alt="Rafael Santos Advocacia Criminal"
                width="900"
                height="261"
                loading="lazy"
              />
            </Link>
            <p>OAB/PR 94.997</p>
            <p>Pato Branco, Paraná · Atuação nacional</p>
          </div>
          <div>
            <h2>Contato</h2>
            <div className="footer-links">
              <a href={telephone}>(46) 99106-1375</a>
              <a href={email}>saantosrafael1@gmail.com</a>
              <Link to="/contato">
                Endereço e outros canais <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div>
            <h2>Informações</h2>
            <div className="footer-links">
              <Link to="/politica-de-privacidade">Política de Privacidade</Link>
              <Link to="/politica-de-cookies">Política de Cookies</Link>
              <Link to="/termos-de-uso">Termos de Uso</Link>
              <button
                type="button"
                onClick={(event) => onAppearance(event.currentTarget)}
              >
                Preferências de aparência
              </button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Rafael Santos. Todos os direitos reservados.</span>
          <span>Estudo V3.1 · Não publicado</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const menuRef = useRef<HTMLDialogElement>(null);
  const appearanceRef = useRef<HTMLDialogElement>(null);
  const photoRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [photo, setPhoto] = useState({ src: "", alt: "" });
  useEffect(() => {
    const title = document.querySelector<HTMLElement>("main h1")?.textContent;
    document.title =
      location.pathname === "/"
        ? "Rafael Santos | Advocacia Criminal"
        : `${title || "Página não encontrada"} | Rafael Santos`;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (location.pathname !== "/")
      document
        .querySelector<HTMLElement>("main h1")
        ?.focus({ preventScroll: true });
  }, [location.pathname]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeMobileMenu = () => {
      if (desktop.matches && menuRef.current?.open) menuRef.current.close();
    };
    desktop.addEventListener("change", closeMobileMenu);
    return () => desktop.removeEventListener("change", closeMobileMenu);
  }, []);
  function openDialog(dialog: HTMLDialogElement | null, trigger: HTMLElement) {
    if (!dialog) return;
    document.querySelector<HTMLDialogElement>("dialog[open]")?.close();
    returnFocus.current = trigger;
    dialog.showModal();
  }
  function restoreFocus() {
    if (!document.querySelector("dialog[open]"))
      returnFocus.current?.focus({ preventScroll: true });
  }
  function openAppearance(trigger: HTMLElement) {
    openDialog(appearanceRef.current, trigger);
  }
  function openPhoto(src: string, alt: string, trigger: HTMLElement) {
    setPhoto({ src, alt });
    openDialog(photoRef.current, trigger);
  }
  function chooseTheme(value: Theme) {
    setTheme(value);
  }
  function closeOnBackdrop(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      event.currentTarget.close();
  }
  return (
    <>
      <a className="skip" href="#main">
        Pular para o conteúdo
      </a>
      <header className="header">
        <div className="wrap header-inner">
          <Link className="brand" to="/" aria-label="Rafael Santos, início">
            <img src={symbol} alt="" width="34" height="42" />
            <span className="brand-text">
              <strong>Rafael Santos</strong>
              <small>Advocacia criminal</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {navigation.map(([to, name]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {name}
              </NavLink>
            ))}
          </nav>
          <div className="actions">
            <button
              className="icon-btn desktop-theme"
              type="button"
              aria-label="Aparência"
              title="Aparência"
              onClick={(event) => openAppearance(event.currentTarget)}
            >
              <Sun aria-hidden="true" />
            </button>
            <div className="desk-contact">
              <WhatsAppLink small>WhatsApp</WhatsAppLink>
            </div>
            <Link
              className="icon-btn mobile-only contact-shortcut"
              to="/contato"
              aria-label="Canais de contato"
            >
              <Phone aria-hidden="true" />
            </Link>
            <button
              className="icon-btn mobile-only"
              type="button"
              aria-label="Abrir menu"
              aria-controls="menu"
              aria-expanded={menuOpen}
              onClick={(event) => {
                openDialog(menuRef.current, event.currentTarget);
                setMenuOpen(true);
              }}
            >
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/atuacao" element={<Atuacao />} />
          <Route path="/orientacoes" element={<Orientacoes />} />
          <Route path="/sobre" element={<Sobre onPhoto={openPhoto} />} />
          <Route path="/contato" element={<Contato />} />
          <Route
            path="/politica-de-privacidade"
            element={<LegalPage kind="privacy" onAppearance={openAppearance} />}
          />
          <Route
            path="/politica-de-cookies"
            element={<LegalPage kind="cookies" onAppearance={openAppearance} />}
          />
          <Route
            path="/termos-de-uso"
            element={<LegalPage kind="terms" onAppearance={openAppearance} />}
          />
          <Route
            path="/depoimentos"
            element={<Navigate to="/sobre" replace />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer onAppearance={openAppearance} />
      <dialog
        ref={menuRef}
        className="dialog"
        id="menu"
        aria-labelledby="menu-title"
        onClick={closeOnBackdrop}
        onClose={() => {
          setMenuOpen(false);
          restoreFocus();
        }}
      >
        <div className="dialog-head">
          <h2 id="menu-title">Navegação</h2>
          <button
            className="icon-btn"
            type="button"
            aria-label="Fechar menu"
            onClick={() => menuRef.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <nav className="menu-nav" aria-label="Navegação mobile">
          {navigation.map(([to, name]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => {
                returnFocus.current = null;
                menuRef.current?.close();
              }}
            >
              {to === "/atuacao"
                ? "Áreas de atuação"
                : to === "/sobre"
                  ? "Sobre o advogado"
                  : name}
              <ArrowRight aria-hidden="true" />
            </NavLink>
          ))}
        </nav>
        <div className="menu-bottom">
          <button
            className="btn"
            type="button"
            onClick={(event) => openAppearance(event.currentTarget)}
          >
            Aparência
          </button>
          <WhatsAppLink>WhatsApp</WhatsAppLink>
        </div>
      </dialog>
      <dialog
        ref={appearanceRef}
        className="dialog"
        aria-labelledby="appearance-title"
        onClick={closeOnBackdrop}
        onClose={restoreFocus}
      >
        <div className="dialog-head">
          <h2 id="appearance-title">Aparência</h2>
          <button
            className="icon-btn"
            type="button"
            aria-label="Fechar aparência"
            onClick={() => appearanceRef.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <p>A escolha fica armazenada somente neste navegador.</p>
        <fieldset className="theme-options">
          <legend>Modo de exibição</legend>
          {(
            [
              ["light", "Claro"],
              ["dark", "Escuro"],
              ["system", "Sistema"],
            ] as const
          ).map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="theme"
                value={value}
                checked={theme === value}
                onChange={() => chooseTheme(value)}
              />
              {label}
            </label>
          ))}
        </fieldset>
        <button
          className="btn"
          type="button"
          onClick={() => setTheme("system")}
        >
          Restaurar padrão do sistema
        </button>
      </dialog>
      <dialog
        ref={photoRef}
        className="dialog photo-dialog"
        aria-labelledby="photo-title"
        onClick={closeOnBackdrop}
        onClose={restoreFocus}
      >
        <div className="dialog-head">
          <h2 id="photo-title">Fotografia</h2>
          <button
            className="icon-btn"
            type="button"
            aria-label="Fechar fotografia"
            onClick={() => photoRef.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <img src={photo.src} alt={photo.alt} />
      </dialog>
    </>
  );
}
