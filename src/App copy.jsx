import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Shield, Scale, Briefcase, Award, Heart, Eye, Handshake,
  ChevronDown, MapPin, Phone, MessageCircle,
  ArrowRight, Clock
} from 'lucide-react';
import AccessibilityWidget from './AccessibilityWidget';

/* Instagram icon (not exported in all lucide-react versions) */
function InstagramIcon({ size = 24, color = 'currentColor', style, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={style} className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { SITE_DATA, WHATSAPP_MESSAGES } from './data';

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }
  })
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

/* ─── Reusable Components ─── */
function Section({ id, className = '', children, dark = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <section
      id={id}
      ref={ref}
      className={`section-padding ${dark ? 'about' : ''} ${className}`}
      style={{ background: dark ? 'var(--color-black-soft)' : undefined }}
    >
      <div className="container">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeader({ subtitle, title, center = true }) {
  return (
    <motion.div variants={fadeUp} className={`section-header ${center ? 'text-center' : ''}`}>
      <span className="subtitle">{subtitle}</span>
      <h2>{title}</h2>
      <div className={center ? 'gold-line-center' : 'gold-line'} />
    </motion.div>
  );
}

function GoldButton({ href, children, variant = 'primary', onClick }) {
  const cls = `btn btn-${variant}`;
  if (href) {
    return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className={cls}>{children}</a>;
  }
  return <button type={onClick ? 'button' : 'submit'} className={cls} onClick={onClick}>{children}</button>;
}

/* ─── Header ─── */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          <a href="#inicio" className="header-logo" onClick={(e) => handleNav(e, '#inicio')}>
            <img src="/assets/logo.png" alt={`${SITE_DATA.name} - Logo`} />
          </a>

          <nav className="header-nav">
            {SITE_DATA.navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleNav(e, link.href)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-cta">
            <GoldButton href={`${SITE_DATA.whatsappLink}?text=${encodeURIComponent(WHATSAPP_MESSAGES.default)}`} variant="whatsapp">
              <MessageCircle size={16} /> WhatsApp
            </GoldButton>
          </div>

          <button
            className={`mobile-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {SITE_DATA.navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleNav(e, link.href)}>
                {link.label}
              </a>
            ))}
            <GoldButton
              href={`${SITE_DATA.whatsappLink}?text=${encodeURIComponent(WHATSAPP_MESSAGES.default)}`}
              variant="whatsapp"
            >
              Fale pelo WhatsApp
            </GoldButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-bg" />
      <div className="container hero-inner">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-badge">{SITE_DATA.tagline}</span>
          <h1 className="hero-title">
            Experiência e compromisso na defesa dos{' '}
            <span className="highlight">seus direitos.</span>
          </h1>
          <p className="hero-description">
            Há mais de 20 anos oferecendo orientação jurídica nas áreas Previdenciária,
            Cível e Trabalhista, com atendimento próximo, responsável e humanizado.
          </p>

          <div className="hero-highlights">
            {[
              { icon: Award, text: 'Mais de 20 anos de experiência' },
              { icon: Shield, text: 'Direito Previdenciário' },
              { icon: MapPin, text: 'Salto de Pirapora/SP' }
            ].map((item, i) => (
              <div key={i} className="hero-highlight-item">
                <item.icon size={16} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          <div className="hero-buttons">
            <GoldButton href={`${SITE_DATA.whatsappLink}?text=${encodeURIComponent(WHATSAPP_MESSAGES.default)}`} variant="whatsapp">
              <MessageCircle size={18} /> Fale com a advogada
            </GoldButton>
            <GoldButton href="#areas" variant="outline">
              Conheça nossa atuação
            </GoldButton>
          </div>
        </motion.div>

        {/* Fotografia agora é fundo da seção via CSS; mantemos apenas texto e CTAs */}
      </div>
    </section>
  );
}

/* ─── About ─── */
function About() {
  return (
    <Section id="sobre" dark>
      <div className="about-grid">
        <motion.div variants={fadeUp} className="about-image">
          <img
            src="/assets/dra-gleice.webp"
            alt={`${SITE_DATA.name} em seu escritório`}
            loading="lazy"
          />
        </motion.div>
        <motion.div variants={fadeUp}>
          <SectionHeader subtitle="Sobre a Advocacia" title="Experiência construída ao longo de mais de duas décadas." center={false} />
          <p style={{ marginTop: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
            Com mais de 20 anos de atuação na advocacia, Dra. Gleice Fabiola dedica sua
            trajetória à orientação jurídica e à defesa dos direitos de seus clientes. Com
            atuação nas áreas Previdenciária, Cível e Trabalhista, busca oferecer um
            atendimento responsável, próximo e transparente, respeitando as particularidades
            de cada situação.
          </p>
          <div className="about-experience-badge">
            <span className="number">20+</span>
            <span className="label">Anos de<br />experiência</span>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

/* ─── Areas ─── */
const iconMap = { Shield, Scale, Briefcase };

function Areas() {
  return (
    <Section id="areas">
      <SectionHeader subtitle="Áreas de Atuação" title="Como podemos ajudar você" />
      <div className="areas-grid">
        {SITE_DATA.areas.map((area, i) => {
          const Icon = iconMap[area.icon] || Shield;
          return (
            <motion.div key={area.id} variants={fadeUp} custom={i} className="area-card">
              <div className="area-icon"><Icon size={24} /></div>
              <h3>{area.title}</h3>
              <p style={{ marginBottom: 'var(--space-md)' }}>{area.description}</p>
              <ul>
                {area.services.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <GoldButton
                href={`${SITE_DATA.whatsappLink}?text=${encodeURIComponent(area.whatsappMessage)}`}
                variant="outline"
              >
                Saiba mais <ArrowRight size={14} />
              </GoldButton>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/* ─── Differentials ─── */
const diffIcons = { Award, Heart, Eye, Handshake };

function Differentials() {
  return (
    <Section id="diferenciais" dark className="differentials">
      <SectionHeader subtitle="Diferenciais" title="Por que escolher a Dra. Gleice Fabiola" />
      <div className="diff-grid">
        {SITE_DATA.differentials.map((d, i) => {
          const Icon = diffIcons[d.icon] || Award;
          return (
            <motion.div key={i} variants={fadeUp} custom={i} className="diff-item">
              <div className="diff-icon"><Icon size={24} /></div>
              <h4>{d.title}</h4>
              <p>{d.description}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/* ─── How It Works ─── */
function HowItWorks() {
  return (
    <Section id="como-funciona">
      <SectionHeader subtitle="Como Funciona" title="O processo de atendimento" />
      <div className="steps-container">
        {SITE_DATA.steps.map((step, i) => (
          <motion.div key={i} variants={fadeUp} custom={i} className="step-card">
            <div className="step-number">{step.number}</div>
            <h4>{step.title}</h4>
            <p>{step.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ─── FAQ ─── */
function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <Section id="faq" dark>
      <SectionHeader subtitle="Dúvidas Frequentes" title="Perguntas comuns sobre nossos serviços" />
      <div className="faq-list">
        {SITE_DATA.faq.map((item, i) => (
          <motion.div key={i} variants={fadeUp} className="faq-item">
            <button
              className={`faq-question ${openIndex === i ? 'open' : ''}`}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              {item.question}
              <ChevronDown size={20} />
            </button>
            <div className={`faq-answer ${openIndex === i ? 'open' : ''}`}>
              <p>{item.answer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ─── Contact Form ─── */
function ContactForm() {
  const [form, setForm] = useState({
    name: '', phone: '', subject: '', hasProcess: '', description: ''
  });

  const subjects = [
    'Aposentadoria', 'Auxílio-doença', 'Benefícios por incapacidade',
    'BPC/LOAS', 'Outros assuntos relacionados ao INSS',
    'Direito Cível', 'Direito Trabalhista', 'Outro assunto'
  ];

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.subject) return;
    const msg = WHATSAPP_MESSAGES.formTemplate(form);
    window.open(`${SITE_DATA.whatsappLink}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const phoneMask = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d;
    if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };

  return (
    <Section id="contato" className="contact-section">
      <SectionHeader subtitle="Contato" title="Envie suas informações pelo WhatsApp" />
      <div className="contact-grid">
        <motion.div variants={fadeUp}>
          <p style={{ marginBottom: 'var(--space-xl)' }}>
            Preencha o formulário abaixo para iniciar o atendimento. Suas informações serão
            enviadas diretamente pelo WhatsApp, sem armazenamento de dados.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            {[
              { icon: Phone, label: SITE_DATA.phoneDisplay },
              { icon: InstagramIcon, label: SITE_DATA.instagramHandle },
              { icon: MapPin, label: SITE_DATA.address.full }
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-md)' }}>
                <item.icon size={20} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.form variants={fadeUp} onSubmit={handleSubmit} style={{ background: 'var(--panel)', padding: 'var(--space-2xl)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Nome completo *</label>
            <input className="form-input" id="name" name="name" required value={form.name} onChange={handleChange} placeholder="Seu nome completo" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="phone">Número de WhatsApp *</label>
            <input className="form-input" id="phone" name="phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: phoneMask(e.target.value) })} placeholder="(15) 99999-9999" maxLength={15} />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="subject">Qual assunto deseja tratar? *</label>
            <select className="form-select" id="subject" name="subject" required value={form.subject} onChange={handleChange}>
              <option value="">Selecione uma opção</option>
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Já possui processo ou solicitação em andamento?</label>
            <div className="form-radio-group">
              {['Sim', 'Não', 'Não sei informar'].map((opt) => (
                <label key={opt} className="form-radio-label">
                  <input type="radio" name="hasProcess" value={opt} checked={form.hasProcess === opt} onChange={handleChange} />
                  {opt}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Como podemos ajudar?</label>
            <textarea className="form-textarea" id="description" name="description" value={form.description} onChange={handleChange} placeholder="Descreva brevemente sua necessidade..." />
          </div>

          <GoldButton variant="whatsapp" onClick={handleSubmit}>
            <MessageCircle size={18} /> Enviar informações pelo WhatsApp
          </GoldButton>

          <p className="form-privacy">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }}>
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Suas informações são enviadas diretamente pelo WhatsApp e não são armazenadas
            neste site. Não envie documentos ou informações sigilosas nesta etapa inicial.
          </p>
        </motion.form>
      </div>
    </Section>
  );
}

/* ─── Location ─── */
function Location() {
  return (
    <Section id="localizacao">
      <SectionHeader subtitle="Localização" title="Onde estamos" />
      <div className="location-content">
        <motion.div variants={fadeUp}>
          <div className="location-info-item">
            <MapPin size={24} />
            <div>
              <h4 style={{ marginBottom: 'var(--space-xs)' }}>Endereço do escritório</h4>
              <p>{SITE_DATA.address.full}</p>
            </div>
          </div>
          <div className="location-info-item">
            <Clock size={24} />
            <div>
              <h4 style={{ marginBottom: 'var(--space-xs)' }}>Atendimento</h4>
              <p>Agendamento prévio pelo WhatsApp ou presencialmente.</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-xl)', flexWrap: 'wrap' }}>
            <GoldButton href={SITE_DATA.address.mapsLink} variant="outline">
              <MapPin size={16} /> Abrir no Google Maps
            </GoldButton>
            <GoldButton href={`${SITE_DATA.whatsappLink}?text=${encodeURIComponent(WHATSAPP_MESSAGES.default)}`} variant="whatsapp">
              <MessageCircle size={16} /> Falar pelo WhatsApp
            </GoldButton>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="location-map">
          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE_DATA.address.full)}&output=embed`}
            title={`Localização do escritório ${SITE_DATA.name}`}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </Section>
  );
}

/* ─── Instagram ─── */
function InstagramSection() {
  return (
    <Section id="instagram" dark className="instagram-section">
      <motion.div variants={fadeUp}>
        <InstagramIcon size={40} color="var(--accent)" style={{ marginBottom: 'var(--space-lg)' }} />
        <h2>Acompanhe no Instagram</h2>
        <p style={{ margin: 'var(--space-md) auto', maxWidth: '500px' }}>
          Conteúdos informativos sobre Direito Previdenciário, atualizações do INSS e
          orientações jurídicas para você.
        </p>
        <a
          href={SITE_DATA.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-link"
        >
          <InstagramIcon size={20} /> {SITE_DATA.instagramHandle} <ArrowRight size={16} />
        </a>
      </motion.div>
    </Section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/assets/logo.png" alt={`${SITE_DATA.name} - Logo`} />
            <p>
              Advocacia previdenciária, cível e trabalhista com mais de 20 anos de
              experiência. Atendimento responsável e humanizado em Salto de Pirapora/SP.
            </p>
          </div>

          <div className="footer-col">
            <h5>Navegação</h5>
            {SITE_DATA.navLinks.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </div>

          <div className="footer-col">
            <h5>Áreas</h5>
            {SITE_DATA.areas.map((a) => (
              <a key={a.id} href="#areas">{a.title}</a>
            ))}
          </div>

          <div className="footer-col">
            <h5>Contato</h5>
            <a href={`${SITE_DATA.whatsappLink}?text=${encodeURIComponent(WHATSAPP_MESSAGES.default)}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={SITE_DATA.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={SITE_DATA.address.mapsLink} target="_blank" rel="noopener noreferrer">
              Google Maps
            </a>
            <p style={{ marginTop: 'var(--space-sm)', fontSize: '0.85rem' }}>
              {SITE_DATA.address.city}/{SITE_DATA.address.state}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {SITE_DATA.name}. Todos os direitos reservados.</p>
          <p>Advocacia Previdenciária | Salto de Pirapora/SP</p>
        </div>
      </div>
    </footer>
  );
}

/* ─── Floating WhatsApp ─── */
function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={`${SITE_DATA.whatsappLink}?text=${encodeURIComponent(WHATSAPP_MESSAGES.default)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          aria-label="Conversar pelo WhatsApp"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.1 }}
        >
          <MessageCircle size={30} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/* ─── App ─── */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Areas />
        <Differentials />
        <HowItWorks />
        <FAQ />
        <ContactForm />
        <Location />
        <InstagramSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <AccessibilityWidget />
    </>
  );
}