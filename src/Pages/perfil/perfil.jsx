import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './perfil.css'; 

function Perfil() {
  const navigate = useNavigate();

  const [idUsuario, setIdUsuario] = useState(() => {
    return parseInt(localStorage.getItem('id_user')) || null;
  }); 
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cpf, setCpf] = useState('');

  useEffect(() => {
    const carregarDadosUsuario = async () => {
      // Se não tiver nenhum ID no localStorage, manda de volta pro login por segurança
      if (!idUsuario) {
        alert("Sessão expirada. Faça login novamente.");
        navigate('/');
        return;
      }

      try {
        const resposta = await fetch(`http://localhost:8080/usuario/`);
        if (resposta.ok) {
          const usuarios = await resposta.json();
          
          const usuarioAtual = usuarios.find(u => u.id_user === idUsuario);
          
          if (usuarioAtual) {
            setNome(usuarioAtual.user_name);
            setEmail(usuarioAtual.email_user);
            setSenha(usuarioAtual.senha_user);
            setCpf(usuarioAtual.cpf_user);
          } else {
            alert("Usuário não encontrado no sistema.");
          }
        }
      } catch (error) {
        console.error("Erro ao carregar dados do perfil:", error);
      }
    };

    carregarDadosUsuario();
  }, [idUsuario, navigate]);


  //  FUNÇÃO DE ATUALIZAR (PUT)
  const handleAtualizar = async (e) => {
    e.preventDefault();

    const dadosAtualizados = {
      cpf_user: cpf, 
      user_name: nome,
      email_user: email,
      senha_user: senha
    };

    try {
      const resposta = await fetch(`http://localhost:8080/usuario/atualizar/${idUsuario}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosAtualizados)
      });

      if (resposta.ok) {
        alert("Perfil atualizado com sucesso no EchoVision!");
      } else {
        alert("Erro ao atualizar os dados no servidor Java.");
      }
    } catch (error) {
      console.error("Erro na requisição de atualização:", error);
    }
  };

  //  FUNÇÃO DE DELETAR (DELETE)
  const handleDeletarConta = async () => {
    const confirmar = window.confirm("Tem certeza absoluta que deseja excluir sua conta? Esta ação não pode ser desfeita.");
    
    if (!confirmar) return;

    try {
      const resposta = await fetch(`http://localhost:8080/usuario/deletar/${idUsuario}`, {
        method: 'DELETE'
      });

      if (resposta.ok) {
        alert("Sua conta foi removida com sucesso do nosso sistema.");
        navigate('/'); // Redireciona o usuário deslogado de volta para a tela de Login
      } else {
        alert("Erro ao tentar deletar a conta.");
      }
    } catch (error) {
      console.error("Erro na requisição de exclusão:", error);
    }
  };

  return (
    <>
      {/* Ondas de Fundo */}
      <div className="wave-wrapper">
        <svg className="organic-waves" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path className="wave path-1" d="M0,160 C320,300,420,0,720,160 C1020,320,1120,0,1440,160 V320 H0 Z"></path>
          <path className="wave path-2" d="M0,160 C320,0,420,300,720,160 C1020,20,1120,320,1440,160 V320 H0 Z"></path>
          <path className="wave path-3" d="M0,160 C160,200,320,100,480,160 C640,220,800,100,960,160 C1120,220,1280,100,1440,160 V320 H0 Z"></path>
        </svg>
      </div>

      <main className="auth-main">
        <div className="login-container perfil-container" style={{ position: 'relative' }}>
          <button 
            type="button" 
            className="btn-back-clean" 
            onClick={() => navigate('/inicio')} 
            title="Voltar"
            aria-label="Botão Voltar"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2>Seu Perfil</h2>
          <p style={{ color: '#aaa', marginBottom: '20px', textAlign: 'center' }}>Atualize seus dados ou gerencie sua conta</p>          
          <form onSubmit={handleAtualizar}>
            {/* Input Nome */}
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Nome Completo" 
                required 
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
              <div className="icon"><i className="fa-solid fa-user"></i></div>
            </div>

            {/* Input CPF */}
            <div className="input-group">
              <input 
                type="number" 
                placeholder="CPF" 
                required 
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
              />
              <div className="icon"><i className="fa-solid fa-id-card"></i></div>
            </div>

            {/* Input E-mail */}
            <div className="input-group">
              <input 
                type="email" 
                placeholder="E-mail" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="icon"><i className="fa-solid fa-envelope"></i></div>
            </div>
            
            {/* Input Senha */}
            <div className="input-group">
              <input 
                type="password" 
                placeholder="Nova Senha" 
                required 
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
              <div className="icon"><i className="fa-solid fa-lock"></i></div>
            </div>

            <button type="submit" className="btn-login" style={{ backgroundColor: '#4ade80' }}>
              Salvar Alterações
            </button>

            {/* Botão de Excluir Conta (Garante o DELETE) */}
            <button 
              type="button" 
              className="btn-login" 
              onClick={handleDeletarConta}
              style={{ backgroundColor: '#ef4444', marginTop: '10px' }}
            >
              Excluir minha Conta
            </button>
          </form>
        </div>
      </main>
    </>
  );
}

export default Perfil;