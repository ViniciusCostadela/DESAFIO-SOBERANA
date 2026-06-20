import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

function Dashboard({ setScreen, setSelectedProductId }) {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await api.get('/products');
      return response.data;
    },
  });

  if (isLoading) return <div style={{ padding: '20px', color: 'var(--text-muted)' }}>⏳ Carregando produtos...</div>;
  if (error) return <div style={{ padding: '20px', color: 'var(--danger)' }}>❌ Erro ao carregar produtos.</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>📦 Controle de Estoque</h2>
        <button onClick={() => setScreen('create')} class="btn btn-primary">
          ➕ Novo Produto
        </button>
      </div>

      <div class="table-container">
        <table class="custom-table">
          <thead>
            <tr>
              <th>Nome do Produto</th>
              <th>Preço</th>
              <th>Quantidade</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product) => (
              <tr 
                key={product.id} 
                onClick={() => { setSelectedProductId(product.id); setScreen('details'); }}
              >
                <td><span class="product-link">{product.name}</span></td>
                <td>R$ {Number(product.price).toFixed(2)}</td>
                <td>
                  <span style={{ 
                    fontWeight: '600', 
                    color: product.quantity === 0 ? 'var(--danger)' : 'var(--text-main)' 
                  }}>
                    {product.quantity} un
                  </span>
                </td>
              </tr>
            ))}
            {products?.length === 0 && (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '30px' }}>
                  Nenhum produto cadastrado no sistema.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;