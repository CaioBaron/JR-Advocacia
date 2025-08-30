import React, { useState } from 'react';
import '../App.css';

const AdvogadoCard = ({ advogado }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="advogado-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={advogado.foto} alt={`Foto de ${advogado.nome}`} className="advogado-foto" />
      <h3 className="advogado-nome">{advogado.nome}</h3>
      <p className="advogado-resumo">{advogado.resumo}</p>
      <div className={`advogado-full-desc ${isHovered ? 'visible' : ''}`}>
        <p>{advogado.descricaoCompleta}</p>
      </div>
    </div>
  );
};

export default AdvogadoCard;