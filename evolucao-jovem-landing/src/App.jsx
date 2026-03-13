import { useMemo, useState } from 'react'

const pains = [
  'Ainda não sabe qual profissão escolher',
  'Quer começar a trabalhar mais cedo',
  'Quer descobrir áreas com oportunidades reais',
  'Quer sair na frente na construção da carreira',
]

const benefits = [
  {
    title: 'Direção profissional',
    text: 'Entenda melhor quais caminhos combinam com seu momento e com seu futuro.',
  },
  {
    title: 'Áreas com oportunidades',
    text: 'Conheça possibilidades profissionais que podem abrir portas mais cedo.',
  },
  {
    title: 'Informações de formação',
    text: 'Veja caminhos de capacitação e preparação para entrar no mercado com mais confiança.',
  },
]

const areas = [
  {
    title: 'Tecnologia',
    text: 'Áreas ligadas a inovação, criação digital, suporte, programação e soluções modernas.',
  },
  {
    title: 'Administração e Negócios',
    text: 'Caminhos para quem quer aprender gestão, organização, atendimento e visão de mercado.',
  },
  {
    title: 'Saúde e Bem-estar',
    text: 'Possibilidades para jovens que se interessam por cuidado, atenção e impacto na vida das pessoas.',
  },
]

const testimonials = [
  {
    name: 'Ana, 17 anos',
    text: 'Eu tinha muita dúvida sobre o que fazer. Depois que comecei a buscar orientação, consegui enxergar possibilidades reais para o meu futuro.',
  },
  {
    name: 'Lucas, 18 anos',
    text: 'Percebi que começar cedo faz diferença. Hoje penso com mais clareza sobre formação e mercado de trabalho.',
  },
]

function App() {
  const [form, setForm] = useState({ nome: '', email: '', whatsapp: '' })
  const [status, setStatus] = useState({ type: '', message: '' })

  const whatsappHref = useMemo(() => {
    const message = encodeURIComponent(
      `Olá! Meu nome é ${form.nome || '___'}. Quero receber orientação profissional da Evolução Jovem. Email: ${form.email || '___'} | WhatsApp: ${form.whatsapp || '___'}`,
    )
    return `https://wa.me/5582999999999?text=${message}`
  }, [form])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.nome.trim() || !form.email.trim() || !form.whatsapp.trim()) {
      setStatus({ type: 'error', message: 'Preencha nome, e-mail e WhatsApp para continuar.' })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) {
      setStatus({ type: 'error', message: 'Digite um e-mail válido.' })
      return
    }

    setStatus({
      type: 'success',
      message:
        'Cadastro preenchido. Agora clique no botão abaixo para enviar seu contato pelo WhatsApp.',
    })
  }

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#inicio">
            <span className="brand-badge">↗</span>
            <span>Evolução Jovem</span>
          </a>
          <nav className="menu">
            <a href="#beneficios">Benefícios</a>
            <a href="#areas">Áreas</a>
            <a href="#formulario">Cadastro</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Orientação profissional para jovens</span>
              <h1>
                Comece a construir seu <span>futuro profissional</span> hoje.
              </h1>
              <p className="hero-text">
                Receba orientação sobre áreas profissionais, caminhos de formação e
                oportunidades para jovens de 14 a 21 anos.
              </p>

              <div className="hero-points">
                {pains.map((item) => (
                  <div className="hero-point" key={item}>
                    <span className="check">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-card" id="formulario">
              <div className="form-head">
                <span className="mini-badge">Cadastro rápido</span>
                <h2>Quero receber orientação</h2>
                <p>Preencha seus dados para dar o primeiro passo com mais clareza.</p>
              </div>

              <form onSubmit={handleSubmit}>
                <label>
                  Nome
                  <input
                    name="nome"
                    type="text"
                    placeholder="Seu nome"
                    value={form.nome}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  E-mail
                  <input
                    name="email"
                    type="email"
                    placeholder="voce@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  WhatsApp
                  <input
                    name="whatsapp"
                    type="tel"
                    placeholder="(82) 99999-9999"
                    value={form.whatsapp}
                    onChange={handleChange}
                  />
                </label>

                <button className="primary-button" type="submit">
                  Validar cadastro
                </button>
              </form>

              {status.message ? (
                <div className={`status-box ${status.type}`}>{status.message}</div>
              ) : null}

              <a className="secondary-button" href={whatsappHref} target="_blank" rel="noreferrer">
                Enviar pelo WhatsApp
              </a>

              <small className="helper-text">
                Dica: troque o número do WhatsApp no arquivo <strong>src/App.jsx</strong>.
              </small>
            </div>
          </div>
        </section>

        <section className="section" id="beneficios">
          <div className="container">
            <div className="section-heading center">
              <span className="eyebrow">Por que se cadastrar</span>
              <h2>O que você vai encontrar na Evolução Jovem</h2>
              <p>
                Uma landing pensada para transformar interesse em cadastro e aproximar os jovens de
                oportunidades reais.
              </p>
            </div>

            <div className="cards-grid">
              {benefits.map((item) => (
                <article className="info-card" key={item.title}>
                  <div className="card-icon">◆</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt-section" id="areas">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Áreas em destaque</span>
              <h2>Caminhos para começar a pensar sua carreira</h2>
            </div>

            <div className="cards-grid areas-grid">
              {areas.map((item) => (
                <article className="area-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split-section">
            <div>
              <span className="eyebrow">Como funciona</span>
              <h2>Simples, rápido e feito para converter</h2>
              <ol className="steps-list">
                <li>Preencha nome, e-mail e WhatsApp.</li>
                <li>Valide o cadastro na própria página.</li>
                <li>Envie os dados para seu atendimento pelo WhatsApp.</li>
              </ol>
            </div>

            <div className="testimonials-box">
              <span className="eyebrow">Percepção do público</span>
              {testimonials.map((item) => (
                <blockquote key={item.name}>
                  <p>“{item.text}”</p>
                  <footer>{item.name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <div>
            <strong>Evolução Jovem</strong>
            <p>Landing pronta para captar leads com visual jovem, direto e persuasivo.</p>
          </div>
          <a href="#formulario">Quero receber orientação</a>
        </div>
      </footer>
    </div>
  )
}

export default App
