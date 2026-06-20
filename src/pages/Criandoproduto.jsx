import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';

function CreateProduct({ setScreen }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newProduct) => api.post('/products', newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
      setScreen('dashboard');
    },
    onError: () => alert('Erro ao cadastrar produto.')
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
        <button onClick={() => setScreen('dashboard')} class="btn btn-secondary" style={{ padding: '8px 12px' }}>⬅️ Voltar</button>
        <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>➕ Cadastrar Novo Produto</h2>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: '480px', border: '1px solid var(--border-color)', padding: '28px', borderRadius: 'var(--radius)' }}>
        <div class="form-group">
          <label>Nome do Produto *</label>
          <input class="form-control" placeholder="Ex: Fio Dental " {...register('name', { required: true })} />
          {errors.name && <span class="error-message">O nome é obrigatório</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div class="form-group">
            <label>Preço (R$) *</label>
            <input type="number" step="0.01" class="form-control" placeholder="0.00" {...register('price', { required: true, min: 0.01 })} />
            {errors.price && <span class="error-message">Preço inválido</span>}
          </div>

          <div class="form-group">
            <label>Qtd em Estoque *</label>
            <input type="number" class="form-control" placeholder="0" {...register('quantity', { required: true })} />
            {errors.quantity && <span class="error-message">Quantidade inválida</span>}
          </div>
        </div>

        <div class="form-group">
          <label>Descrição detalhada</label>
          <textarea class="form-control" rows="3" placeholder="Informações adicionais do item..." {...register('description')} />
        </div>

        <button type="submit" disabled={mutation.isPending} class="btn btn-success" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
          {mutation.isPending ? 'Salvando...' : '💾 Salvar Produto'}
        </button>
      </form>
    </div>
  );
}

export default CreateProduct;