export default function Cart() {
  // Placeholder for cart UI
  return (
    <div className="bg-white shadow-xl rounded-xl p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Cart</h2>
      <div className="mb-4 text-gray-500">No items in cart yet.</div>
      {/* Cart items and actions go here */}
      <button className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition-colors duration-150">Go to Checkout</button>
    </div>
  );
}
