import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';

// Importações padronizadas com caminhos absolutos /src/ para evitar erros de pasta do Vite
import Login from '/src/pages/login/login';
import Cadastro from '/src/pages/cadastro/cadastro'; 
import TelaUsuario from '/src/pages/telaUsuario/telaUsuario';
import Perfil from '/src/pages/perfil/perfil';
import Arena from '/src/pages/arena/arena';
import Galeria from './pages/galeria/galeria';


const Echo = () => <div style={{ padding: '120px 10%', textAlign: 'center' }}><h2>Tela ECO IA (Aguardando migração...)</h2></div>;
const Sobre = () => <div style={{ padding: '120px 10%', textAlign: 'center' }}><h2>Tela Sobre (Aguardando migração...)</h2></div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* 1. GRUPO COM LAYOUT PADRÃO (Header e Footer globais) */}
        <Route element={<RootLayout />}>
          <Route path="/inicio" element={<TelaUsuario />} />
          <Route path="/arena" element={<Arena />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/eco" element={<Echo />} />
          <Route path="/sobre" element={<Sobre />} />
        </Route>

        {/* 2. ROTAS TOTALMENTE ISOLADAS (Telas limpas de autenticação) */}
        <Route path="/" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/perfil" element={<Perfil />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;