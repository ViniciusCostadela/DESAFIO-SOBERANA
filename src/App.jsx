import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import CreateProduct from './pages/Criandoproduto';
import ProductDetails from './pages/Detalhesdeprodutos';
import UpdateProduct from './pages/Updateprodutos';

const appStyle = {
  maxWidth: '900px',
  margin: '40px auto',
  padding: '30px',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
  backgroundColor: '#fff',
  boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
  borderRadius: '8px',
  color: '#24292e'
};

function App() {
  const [screen, setScreen] = useState('dashboard'); 
  const [selectedProductId, setSelectedProductId] = useState(null);

  return (
    <div class="app-container">
      <header class="app-header">
        <h1>🛡️ Painel de Controle Soberana</h1>
        <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' }}>
          Ambiente Administrativo
        </div>
      </header>

      <main>
        {screen === 'dashboard' && (
          <Dashboard setScreen={setScreen} setSelectedProductId={setSelectedProductId} />
        )}
        
        {screen === 'create' && (
          <CreateProduct setScreen={setScreen} />
        )}
        
        {screen === 'details' && (
          <ProductDetails productId={selectedProductId} setScreen={setScreen} />
        )}
        
        {screen === 'update' && (
          <UpdateProduct productId={selectedProductId} setScreen={setScreen} />
        )}
      </main>
    </div>
  );
}

export default App;