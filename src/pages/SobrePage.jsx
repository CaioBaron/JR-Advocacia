import React, { useState } from 'react';

// Dados de exemplo para os advogados
const teamMembers = [
    {
        name: "Dr. João Silva",
        summary: "Especialista em Direito Civil e Família.",
        description: "Dr. João Silva possui mais de 15 anos de experiência, dedicando-se a casos de divórcio, herança e disputas de guarda. Sua abordagem é sempre empática e focada na melhor solução para o cliente.",
        photo: "https://placehold.co/150x150/e2e8f0/4a5568?text=JS"
    },
    {
        name: "Dra. Maria Oliveira",
        summary: "Especialista em Direito Criminal e Empresarial.",
        description: "Dra. Maria Oliveira é reconhecida por sua atuação estratégica e combativa em defesa criminal e por auxiliar empresas a navegarem por complexidades legais, garantindo conformidade e segurança.",
        photo: "https://placehold.co/150x150/e2e8f0/4a5568?text=MO"
    },
    {
        name: "Dr. Pedro Santos",
        summary: "Especialista em Direito Trabalhista e Previdenciário.",
        description: "Com uma vasta experiência, Dr. Pedro Santos é o nome certo para questões relacionadas a direitos trabalhistas, aposentadorias e benefícios do INSS. Seu foco é garantir a justiça e os direitos dos trabalhadores.",
        photo: "https://placehold.co/150x150/e2e8f0/4a5568?text=PS"
    }
];

const AboutPage = () => {
    // Estado para controlar a visibilidade da descrição completa
    const [visibleCard, setVisibleCard] = useState(null);

    const toggleDescription = (index) => {
        setVisibleCard(visibleCard === index ? null : index);
    };

    return (
        <main>
            {/* Seção Hero/Header da Página - Usando a classe CSS pré-definida */}
            <header className="page-header">
                <h1>Sobre o Escritório</h1>
                <p>Nossa história, missão e a equipe que faz a diferença.</p>
            </header>

            {/* Seção de Missão - Usando as classes CSS pré-definidas */}
            <section className="mission-section">
                <div className="mission-content">
                    <div className="mission-text">
                        <h2 className="section-title">Nossa Missão</h2>
                        <p>
                            Nossa missão é fornecer soluções jurídicas de alta qualidade, baseadas em ética,
                            transparência e dedicação total ao cliente. Acreditamos que a justiça é um direito
                            fundamental e trabalhamos incansavelmente para garantir que nossos clientes
                            alcancem os melhores resultados em seus casos.
                        </p>
                    </div>
                    <div className="mission-image-container">
                        <img 
                            src="https://placehold.co/600x400/2d3748/e6b22c?text=A+Justica+e+o+Nosso+Compromisso" 
                            alt="Imagem da nossa missão" 
                            className="mission-image" 
                        />
                    </div>
                </div>
            </section>

            {/* Seção de História - Usando as classes CSS pré-definidas */}
            <section className="history-section">
                <div className="history-content">
                    <div className="history-text">
                        <h2 className="section-title">Nossa História</h2>
                        <p>
                            Fundado em 1995, nosso escritório começou com o sonho de um serviço jurídico mais
                            humano e acessível. Ao longo dos anos, crescemos e expandimos nossa equipe, mas
                            nossa filosofia central permanece a mesma: defender os direitos e interesses de
                            nossos clientes com paixão e excelência.
                        </p>
                    </div>
                    <div className="history-image-container">
                        <img 
                            src="https://placehold.co/600x400/2d3748/e6b22c?text=Nossa+Historia+de+Sucesso" 
                            alt="Imagem da nossa história" 
                            className="history-image" 
                        />
                    </div>
                </div>
            </section>

            {/* Seção de Equipe - Usando as classes CSS pré-definidas */}
            <section className="team-section">
                <h2 className="section-title">Nossa Equipe de Advogados</h2>
                <div className="advogado-grid">
                    {teamMembers.map((member, index) => (
                        <div 
                            key={index} 
                            className="advogado-card"
                            onClick={() => toggleDescription(index)}
                        >
                            <img 
                                src={member.photo} 
                                alt={`Foto de ${member.name}`} 
                                className="advogado-foto"
                            />
                            <h3 className="advogado-nome">{member.name}</h3>
                            <p className="advogado-resumo">{member.summary}</p>
                            {/* Descrição completa que aparece ao clicar */}
                            <div className="advogado-full-desc">
                                <p>{member.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default AboutPage;
