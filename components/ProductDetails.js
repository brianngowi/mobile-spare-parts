export default function ProductDetails({ productId }) {
  // Placeholder for product details UI
  return (
    <div className="bg-white shadow-xl rounded-xl p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Product Details</h2>
      <div className="mb-4 text-gray-600">ID: <span className="font-mono text-blue-600">{productId}</span></div>
      {/* Add more details and actions here */}
      <button className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition-colors duration-150">Add to Cart</button>
    </div>
  );
}
