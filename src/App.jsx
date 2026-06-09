import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Login from '../src/Pages/login/login';
import Cadastro from '../src/Pages/cadastro/cadastro'; 
import TelaUsuario from '..//src/Pages/telaUsuario/telaUsuario';
import Perfil from './Pages/perfil/perfil';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* 1. GRUPO COM LAYOUT PADRÃO (Header e Footer globais) */}
        <Route element={<RootLayout />}>
          <Route path="/inicio" element={<TelaUsuario />} />
          <Route path="/sobre" element={<div>Página Sobre em construção...</div>} />
          {/* Suas próximas telas com cabeçalho (ex: /arena) vão entrar aqui dentro */}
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