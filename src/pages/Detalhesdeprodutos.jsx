import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

function ProductDetails({ productId, setScreen }) {
  const queryClient = useQueryClient();

  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const response = await api.get(`/products/${productId}`);
      return response.data;
    },
  });

  const updateStockMutation = useMutation({
    mutationFn: (updatedData) => api.put(`/products/${productId}`, updatedData),
    onSuccess: () => {
      queryClient.invalidateQueries(['product', productId]);
      queryClient.invalidateQueries(['products']);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => api.delete(`/products/${productId}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      setScreen('dashboard');
    },
  });

  if (isLoading) return <div style={{ padding: '20px', color: 'var(--text-muted)' }}>⏳ Carregando detalhes...</div>;
  if (error) return <div style={{ padding: '20px', color: 'var(--danger)' }}>❌ Erro ao carregar produto.</div>;

  const handleStockChange = (amount) => {
    const newQuantity = product.quantity + amount;
    if (newQuantity < 0) return;
    updateStockMutation.mutate({ ...product, quantity: newQuantity });
  };

  return (
    <div>
      <button onClick={() => setScreen('dashboard')} class="btn btn-secondary" style={{ marginBottom: '24px' }}>
        ⬅️ Voltar para a Listagem
      </button>

      <div class="detail-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '20px' }}>
          <div>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '24px', fontWeight: '700' }}>{product.name}</h3>
            <span style={{ fontSize: '22px', fontWeight: '700', color: 'var(--brand)' }}>R$ {Number(product.price).toFixed(2)}</span>
          </div>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: '1.6', margin: '0 0 24px 0' }}>
          <strong>Descrição:</strong> {product.description || 'Nenhuma descrição informada para este produto.'}
        </p>
        
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
          <div class="stock-control">
            <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)' }}>Estoque atual:</span>
            <button onClick={() => handleStockChange(-1)} class="stock-btn">-</button>
            <span style={{ fontSize: '16px', fontWeight: '700', minWidth: '40px', textAlign: 'center' }}>{product.quantity} un</span>
            <button onClick={() => handleStockChange(1)} class="stock-btn">+</button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <button onClick={() => setScreen('update')} class="btn btn-warning">
            ✏️ Editar Informações
          </button>
          <button onClick={() => { if(confirm('Tem certeza que deseja deletar este item?')) deleteMutation.mutate(); }} class="btn btn-danger" style={{ marginLeft: 'auto' }}>
            🗑️ Excluir Produto
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;