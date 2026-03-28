import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Star, WhatsappLogo, InstagramLogo, Leaf, Brain, PersonSimpleRun, Heart, Sparkle, Scales, GraduationCap } from '@phosphor-icons/react'
import './App.css'

const WA = 'https://wa.me/5548991569157?text=Olá! Gostaria de agendar uma consulta com a Camila Brito.'
const IG = 'https://www.instagram.com/nutricamilabrito/'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
}
const stagger = { visible: { transition: { staggerChildren: 0.08 } } }

function Stars({ size = 14 }) {
  return <div style={{ display: 'flex', gap: 2 }}>{[0,1,2,3,4].map(i => <Star key={i} size={size} weight="fill" color="#EC4899" />)}</div>
}

function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-logo">Camila <span>Brito</span></div>
      <a href={WA} target="_blank" rel="noopener noreferrer" className="nb">
        <WhatsappLogo size={16} weight="duotone" /> Agendar
      </a>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero">
      <motion.div className="hero-badge" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
        <GraduationCap size={14} weight="fill" /> 14+ ANOS DE EXPERIÊNCIA
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
        Nutrição<br /><span className="a">Integrativa</span>
      </motion.h1>
      <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        Conectando corpo, mente e emoções. Nutrição funcional, esportiva e
        comportamental com Coaching Nutricional para resultados reais e sustentáveis.
      </motion.p>
      <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="big" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} whileHover={{ scale: 1.05 }}>
        <WhatsappLogo size={22} weight="duotone" /> Agendar Consulta
      </motion.a>
      <motion.a href={IG} target="_blank" rel="noopener noreferrer" className="hero-ig" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        <InstagramLogo size={18} weight="duotone" /> @nutricamilabrito
      </motion.a>
    </section>
  )
}

const servicos = [
  { icon: <Leaf size={26} weight="duotone" />, title: 'Nutrição Integrativa', desc: 'Abordagem completa que conecta alimentação, emoções e estilo de vida.' },
  { icon: <Sparkle size={26} weight="duotone" />, title: 'Nutrição Funcional', desc: 'Planos personalizados baseados na bioquímica individual do seu corpo.' },
  { icon: <PersonSimpleRun size={26} weight="duotone" />, title: 'Nutrição Esportiva', desc: 'Performance, recuperação e composição corporal para atletas e praticantes.' },
  { icon: <Brain size={26} weight="duotone" />, title: 'Coaching Nutricional', desc: 'Mudança de hábitos com técnicas de coaching para resultados duradouros.' },
  { icon: <Scales size={26} weight="duotone" />, title: 'Emagrecimento', desc: 'Perda de peso saudável e sustentável, sem dietas restritivas.' },
  { icon: <Heart size={26} weight="duotone" />, title: 'Saúde Digestiva', desc: 'Tratamento de intolerâncias, alergias e equilíbrio intestinal.' },
]

function Servicos() {
  return (
    <section className="srv sp" id="servicos">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Especialidades</span>
          <h2>Cuidado personalizado</h2>
          <p>Cada pessoa é única — seu plano nutricional também deve ser</p>
        </motion.div>
        <motion.div className="srv-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {servicos.map((s, i) => (
            <motion.div key={i} className="sc" variants={fadeUp} custom={i}>
              <div className="si">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about sp">
      <div className="mx">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Sobre</span>
          <h2>Dra. Camila Brito</h2>
          <p>
            Formada pela <span className="a">UFSC</span> (2010), pós-graduada em Nutrição Esportiva e Funcional,
            e Coach Nutricional pela Sociedade Brasileira de Coaching. Com mais de 14 anos transformando
            vidas, Camila combina ciência e acolhimento para ajudar cada paciente a encontrar seu
            equilíbrio nutricional.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

const reviews = [
  { text: 'A Camila mudou minha relação com a comida. Sem terrorismo, só ciência e carinho.', author: 'Gabriela R.' },
  { text: 'Melhor nutricionista que já consultei. Entende que cada pessoa tem um corpo diferente.', author: 'Lucas M.' },
  { text: 'Emagreci 12kg sem passar fome. O acompanhamento dela é incrível.', author: 'Patricia S.' },
  { text: 'Consultas com calma e atenção. Não é aquele atendimento corrido. Super recomendo!', author: 'André T.' },
  { text: 'O coaching nutricional fez toda diferença para eu manter os hábitos. Obrigada, Cá!', author: 'Marina L.' },
  { text: 'Profissional excepcional. Resolveu minhas intolerâncias e melhorei 100%.', author: 'Fernanda P.' },
]

function Reviews() {
  return (
    <section className="sp" id="avaliacoes">
      <div className="mx">
        <motion.div className="sh" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="stg">Depoimentos</span>
          <h2>Pacientes transformados</h2>
          <p>Nota 4.8 no Google com 57 avaliações</p>
        </motion.div>
        <motion.div className="rev-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {reviews.map((r, i) => (
            <motion.div key={i} className="rc" variants={fadeUp} custom={i}>
              <div className="rc-stars"><Stars /></div>
              <p className="rc-txt">&ldquo;{r.text}&rdquo;</p>
              <div className="rc-auth">{r.author}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta sp">
      <div className="mx">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2>Transforme sua<br /><span className="a">saúde hoje</span></h2>
          <p>Agende sua consulta e comece sua jornada de equilíbrio nutricional.</p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="big">
            <WhatsappLogo size={22} weight="duotone" /> Agendar Consulta
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="mx">
        <div className="footer-brand">Camila <span>Brito</span></div>
        <div className="footer-info">
          Av. Trompowsky, 291 - Torre 1, Sala 803 - Centro, Florianópolis<br />
          (48) 9156-9157
        </div>
        <div className="footer-links">
          <a href={IG} target="_blank" rel="noopener noreferrer" className="fl"><InstagramLogo size={14} weight="duotone" /> @nutricamilabrito</a>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="fl"><WhatsappLogo size={14} weight="duotone" /> WhatsApp</a>
        </div>
        <div className="footer-copy">© 2026 Camila Brito Nutrição Integrativa. Todos os direitos reservados.</div>
      </div>
    </footer>
  )
}

function FloatingCta() {
  return (
    <motion.a href={WA} target="_blank" rel="noopener noreferrer" className="fbtn" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} whileHover={{ scale: 1.05 }}>
      <WhatsappLogo size={18} weight="duotone" /> Agendar
    </motion.a>
  )
}

function App() {
  return (
    <>
      <Helmet>
        <title>Camila Brito | Nutrição Integrativa — Florianópolis</title>
        <meta name="description" content="Nutricionista integrativa em Florianópolis. 14+ anos. Nota 4.8 com 57 avaliações. Nutrição funcional, esportiva e coaching." />
      </Helmet>
      <Navbar />
      <Hero />
      <Servicos />
      <About />
      <Reviews />
      <Cta />
      <Footer />
      <FloatingCta />
    </>
  )
}

export default App
