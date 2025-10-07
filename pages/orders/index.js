import OrderHistory from '../../components/orders/OrderHistory';

export default function OrdersPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Order History</h1>
      <OrderHistory />
    </div>
  );
}
