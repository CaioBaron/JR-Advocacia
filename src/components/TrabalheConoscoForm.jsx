import React, { useState } from 'react';
import axios from 'axios';
import '../App.css';

const TrabalheConoscoForm = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cargoDesejado: '',
    experiencia: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8080/trabalhe-conosco', formData);
      console.log('Dados enviados com sucesso:', response.data);
      alert('Dados enviados com sucesso!');
      
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        cargoDesejado: '',
        experiencia: '',
      });

    } catch (error) {
      console.error('Erro ao enviar dados:', error);
      alert('Erro ao enviar os dados. Tente novamente.');
    }
  };

  return (
    <div className="form-container">
      <h2>Formulário de Cadastro</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nome">Nome:</label>
          <input type="text" id="nome" name="nome" value={formData.nome} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="email">E-mail:</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="telefone">Telefone:</label>
          <input type="tel" id="telefone" name="telefone" value={formData.telefone} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="cargoDesejado">Cargo Desejado:</label>
          <input type="text" id="cargoDesejado" name="cargoDesejado" value={formData.cargoDesejado} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="experiencia">Experiência:</label>
          <textarea id="experiencia" name="experiencia" value={formData.experiencia} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="submit-btn">Enviar</button>
      </form>
    </div>
  );
};

export default TrabalheConoscoForm;