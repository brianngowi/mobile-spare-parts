export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4 flex flex-col transition-transform duration-200 hover:scale-105 hover:shadow-2xl">
      <div className="flex justify-center items-center h-40 mb-2 bg-gray-50 rounded">
        <img src={product.image} alt={product.name} className="h-32 object-contain" />
      </div>
      <h2 className="text-lg font-semibold mb-1 text-gray-800">{product.name}</h2>
      <p className="text-gray-500 mb-2 text-sm">{product.description}</p>
      <div className="flex justify-between items-center mt-auto">
        <span className="font-bold text-blue-600 text-lg">${product.price}</span>
        <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg shadow hover:from-blue-600 hover:to-blue-700 transition-colors duration-150">Add to Cart</button>
      </div>
    </div>
  );
}
