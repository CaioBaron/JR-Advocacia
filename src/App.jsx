import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SobrePage from './pages/SobrePage';
import AdvogadosPage from './pages/AdvogadosPage';
import TrabalheConoscoPage from './pages/TrabalheConoscoPage';
import ContatoPage from './pages/ContatoPage';
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sobre" element={<SobrePage />} />
          <Route path="/advogados" element={<AdvogadosPage />} />
          <Route path="/trabalhe-conosco" element={<TrabalheConoscoPage />} />
          <Route path="/contato" element={<ContatoPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
