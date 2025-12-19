import { useState } from 'react';
import Header from '../components/Header';
import OrderForm from '../components/OrderForm';
import OrderList from '../components/OrderList';

function OrdersPage() {
  const [orders, setOrders] = useState([]);

  const addOrder = (order) => {
    setOrders([...orders, order]);
  };

  return (
    <>
      <Header />
      <OrderForm onAddOrder={addOrder} />
      <OrderList orders={orders} />
    </>
  );
}

export default OrdersPage;