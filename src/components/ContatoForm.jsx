import React, { useState } from 'react';
import axios from 'axios';
import '../App.css'; 

const ContatoForm = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    assunto: '',
    mensagem: '',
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
      const response = await axios.post('http://localhost:8080/contato', formData);
      console.log('E-mail enviado com sucesso:', response.data);
      alert('Mensagem enviada com sucesso!');
      setFormData({
        nome: '',
        email: '',
        assunto: '',
        mensagem: '',
      });

    } catch (error) {
      console.error('Erro ao enviar e-mail:', error);
      alert('Erro ao enviar a mensagem. Tente novamente.');
    }
  };

  return (
    <div className="form-container">
      <h2>Formulário de Contato</h2>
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
          <label htmlFor="assunto">Assunto:</label>
          <input type="text" id="assunto" name="assunto" value={formData.assunto} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="mensagem">Mensagem:</label>
          <textarea id="mensagem" name="mensagem" value={formData.mensagem} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="submit-btn">Enviar Mensagem</button>
      </form>
    </div>
  );
};

export default ContatoForm;
