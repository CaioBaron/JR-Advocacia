import React from 'react';
import AdvogadoCard from '../components/AdvogadosCard';
import '../App.css';

const AdvogadosPage = () => {
  // Dados de exemplo para os advogados
  const advogados = [
    {
      id: 21,
      nome: 'Dra. Maria Oliveira',
      resumo: 'Especialista em Direito Empresarial e Contratos.',
      descricaoCompleta: 'Dra. Maria Oliveira possui vasta experiência em consultoria jurídica para empresas de todos os portes. Seu trabalho se concentra na elaboração e revisão de contratos, fusões e aquisições, e na resolução de disputas comerciais.',
      foto: '/src/assets/img/AdvogadAA.jpg'
    },
    {
      id: 2,
      nome: 'Dr. João Pereira',
      resumo: 'Especialista em Direito Civil e Família.',
      descricaoCompleta: 'Dr. João Pereira é um advogado com mais de 10 anos de experiência em direito civil, com foco em divórcio, guarda de filhos e sucessões. É conhecido por sua abordagem empática e estratégica em cada caso.',
      foto: '/src/assets/img/AdvogadOO.jpeg' // Mude para uma URL real da foto
    },
    {
      id: 3,
      nome: 'Dra. Luiza Santos',
      resumo: 'Especialista em Direito Penal e Civil.',
      descricaoCompleta: 'Dra. Luiza Santos atua na área penal, com experiência em defesa em processos criminais, e também em direito cível, oferecendo suporte em diversas áreas. Sua experiência e dedicação garantem a melhor defesa para seus clientes.',
      foto: '/src/assets/img/AdvogadAA.jpg'
    },
    {
      id: 4,
      nome: 'Dr. Lucas Santos',
      resumo: 'Especialista em Direito Trabalhista e Previdenciário.',
      descricaoCompleta: 'Dr. Lucas Santos atua na área trabalhista, com experiência em defesa de trabalhadores e empregadores, além de questões previdenciárias. Sua abordagem é sempre focada na melhor solução para seus clientes.',
      foto: '/src/assets/img/AdvogadOO.jpeg'
    },
    {
      id: 5,
      nome: 'Dra. Ana Costa',
      resumo: 'Especialista em Direito Ambiental e Urbanístico.',
      descricaoCompleta: 'Dra. Ana Costa possui ampla experiência em direito ambiental, atuando em casos relacionados a licenciamento ambiental, responsabilidade civil por danos ambientais e questões urbanísticas. Seu compromisso é com a sustentabilidade e o desenvolvimento responsável.',
      foto: '/src/assets/img/AdvogadAA.jpg'
    },
    {
      id: 6,
      nome: 'Dr. Pedro Lima',
      resumo: 'Especialista em Direito Tributário e Fiscal.',
      descricaoCompleta: 'Dr. Pedro Lima é um advogado com vasta experiência em direito tributário, oferecendo consultoria para empresas e indivíduos sobre planejamento tributário, contencioso fiscal e questões relacionadas a impostos. Sua expertise ajuda seus clientes a navegar pelo complexo sistema tributário brasileiro.',
      foto: '/src/assets/img/AdvogadOO.jpeg'
    },
    {
      id: 7,
      nome: 'Dra. Carla Mendes',
      resumo: 'Especialista em Direito Internacional e Comércio Exterior.',
      descricaoCompleta: 'Dra. Carla Mendes atua na área de direito internacional, com foco em comércio exterior, contratos internacionais e resolução de disputas transnacionais. Sua experiência global proporciona aos seus clientes uma visão ampla e estratégica.',
      foto: '/src/assets/img/AdvogadAA.jpg'
    },
    {
      id: 8,
      nome: 'Dr. Rafael Gomes',
      resumo: 'Especialista em Propriedade Intelectual e Tecnologia.',
      descricaoCompleta: 'Dr. Rafael Gomes é um advogado especializado em propriedade intelectual, atuando em casos relacionados a patentes, marcas, direitos autorais e tecnologia. Sua abordagem inovadora ajuda startups e empresas de tecnologia a protegerem seus ativos intangíveis.',
      foto: '/src/assets/img/AdvogadOO.jpeg'
    },
    {
      id: 9,
      nome: 'Dra. Beatriz Fernandes',
      resumo: 'Especialista em Direito da Saúde e Bioética.',
      descricaoCompleta: 'Dra. Beatriz Fernandes possui vasta experiência em direito da saúde, atuando em questões relacionadas a responsabilidade civil médica, bioética e regulação do setor de saúde. Seu compromisso é garantir os direitos dos pacientes e profissionais de saúde.',
      foto: '/src/assets/img/AdvogadAA.jpg'
    }
  ];

  return (
    <div className="page-content">
      <h1>Nossos Advogados</h1>
      <p>Conheça a nossa equipe de profissionais altamente qualificados e experientes, prontos para te atender.</p>
      <div className="advogado-grid">
        {advogados.map(advogado => (
          <AdvogadoCard key={advogado.id} advogado={advogado} />
        ))}
      </div>
    </div>
  );
};

export default AdvogadosPage;