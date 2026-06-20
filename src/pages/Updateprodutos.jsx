import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

function UpdateProduct({ productId, setScreen }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const queryClient = useQueryClient();

  const { data: product } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const response = await api.get(`/products/${productId}`);
      return response.data;
    },
  });

  useEffect(() => {
    if (product) reset(product);
  }, [product, reset]);

  const mutation = useMutation({
    mutationFn: (updatedProduct) => api.put(`/products/${productId}`, updatedProduct),
    onSuccess: () => {
      queryClient.invalidateQueries(['product', productId]);
      queryClient.invalidateQueries(['products']);
      setScreen('details');
    },
  });

  const onSubmit = (data) => {
    mutation.mutate({
      name: data.name,
      price: Number(data.price),
      quantity: Number(data.quantity),
      description: data.description,
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => setScreen('details')} class="btn btn-secondary" style={{ padding: '8px 12px' }}>❌ Cancelar</button>
        <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>✏️ Editar Registro</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: '480px', border: '1px solid var(--border-color)', padding: '28px', borderRadius: 'var(--radius)' }}>
        <div class="form-group">
          <label>Nome do Produto</label>
          <input class="form-control" {...register('name', { required: true })} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div class="form-group">
            <label>Preço (R$)</label>
            <input type="number" step="0.01" class="form-control" {...register('price', { required: true, min: 0.01 })} />
          </div>

          <div class="form-group">
            <label>Quantidade</label>
            <input type="number" class="form-control" {...register('quantity', { required: true })} />
          </div>
        </div>

        <div class="form-group">
          <label>Descrição</label>
          <textarea class="form-control" rows="3" {...register('description')} />
        </div>

        <button type="submit" class="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
          {mutation.isPending ? 'Atualizando...' : '🔄 Atualizar Informações'}
        </button>
      </form>
    </div>
  );
}

export default UpdateProduct;