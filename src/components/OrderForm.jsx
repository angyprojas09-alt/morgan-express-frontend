import { useState } from 'react';

function OrderForm({ onAddOrder }) {
  const [client, setClient] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddOrder({
      id: Date.now(),
      client,
      address,
      status: 'Pendiente'
    });
    setClient('');
    setAddress('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nuevo Pedido</h2>
      <input value={client} onChange={e => setClient(e.target.value)} placeholder="Cliente" required />
      <input value={address} onChange={e => setAddress(e.target.value)} placeholder="Dirección" required />
      <button type="submit">Guardar</button>
    </form>
  );
}

export default OrderForm;