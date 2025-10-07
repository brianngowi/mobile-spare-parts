export default function HeroBanner() {
  return (
    <section className="bg-gradient-to-r from-purple-700 to-purple-500 h-64 flex items-center justify-center rounded-xl mb-8">
      <div className="text-center text-white">
        <h1 className="text-3xl font-bold mb-2">Find All Your Mobile Spare Parts</h1>
        <p className="text-lg mb-4">Quality, Fast Delivery, and Great Prices</p>
        <div className="flex justify-center gap-4">
          <button className="bg-white text-purple-700 font-bold px-6 py-2 rounded-lg shadow hover:bg-gray-100 transition">Shop Now</button>
          <button className="bg-purple-900 text-white font-bold px-6 py-2 rounded-lg shadow hover:bg-purple-800 transition">Contact Us</button>
        </div>
      </div>
    </section>
  );
}
