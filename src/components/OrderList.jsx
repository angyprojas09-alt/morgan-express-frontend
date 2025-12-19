function OrderList({ orders }) {
  return (
    <section>
      <h2>Pedidos</h2>
      <ul>
        {orders.map(order => (
          <li key={order.id}>
            {order.client} - {order.address} ({order.status})
          </li>
        ))}
      </ul>
    </section>
  );
}

export default OrderList;