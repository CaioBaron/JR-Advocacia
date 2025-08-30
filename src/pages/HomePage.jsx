import { useState, useEffect } from 'react';

const App = () => {
  const [setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div>
      <main>
        {/* Seção Hero - Banner Principal */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">Advocacia de Confiança</h1>
            <p className="hero-subtitle">Especialistas em diversas áreas do direito, prontos para defender seus interesses com a máxima dedicação e profissionalismo.</p>
            <a href="#" className="hero-btn">ENTRE EM CONTATO</a>
          </div>
        </section>

        {/* Seção de Serviços */}
        <section className="services-section">
          <h2 className="section-title">Nossos Serviços</h2>
          <div className="services-grid">
            <div className="service-card">
              <span className="service-icon">⚖️</span>
              <h3 className="service-title">Direito Cívil</h3>
              <p className="service-description">Atuamos em questões de família, sucessões, contratos e responsabilidade civil, garantindo a proteção dos seus direitos.</p>
            </div>
            <div className="service-card">
              <span className="service-icon">💼</span>
              <h3 className="service-title">Direito Trabalhista</h3>
              <p className="service-description">Assessoria e representação legal em disputas entre empregadores e empregados, buscando a justiça e a reparação devida.</p>
            </div>
            <div className="service-card">
              <span className="service-icon">🏛️</span>
              <h3 className="service-title">Direito Empresarial</h3>
              <p className="service-description">Orientação jurídica para empresas, desde a constituição até a resolução de litígios e contratos comerciais complexos.</p>
            </div>
          </div>
        </section>

        {/* Seção de Missão e Valores */}
        <section className="mission-section">
          <div className="mission-content">
            <div className="mission-text">
              <h2 className="section-title">Nossa Missão</h2>
              <p>Ser um escritório de advocacia referência, reconhecido pela excelência técnica, ética inquestionável e pela capacidade de oferecer soluções jurídicas eficazes e inovadoras aos nossos clientes.</p>
            </div>
            <div className="mission-image-container">
              <img src="https://placehold.co/600x400/2d3748/ffffff?text=NOSSA+MISSAO" alt="Pessoas trabalhando juntas em um escritório de advocacia." className="mission-image" />
            </div>
          </div>
        </section>

        {/* Seção de Chamada para Ação */}
        <section className="cta-section">
          <div className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">Agende sua Consulta</h2>
              <p className="cta-text">Estamos prontos para ouvir sua história e traçar a melhor estratégia para o seu caso.</p>
              <a href="/contato" className="cta-btn">FALE CONOSCO</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
