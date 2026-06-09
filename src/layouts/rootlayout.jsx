import React from 'react';
import { Outlet } from 'react-router-dom'; 
import Header from '../components/header'; 
import Footer from '../components/footer'; 

function RootLayout() {
  return (
    <>
      <Header />
      
      {/* O main envolve o conteúdo dinâmico das páginas */}
      <main className="home-container">
        <Outlet /> 
      </main>

      <Footer />
    </>
  );
}

export default RootLayout;