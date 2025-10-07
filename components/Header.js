import { FaUser, FaShoppingCart, FaBars } from 'react-icons/fa';

export default function Header() {
  return (
    <header className="bg-white shadow flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-4">
        <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
        <span className="font-bold text-xl text-purple-700">Mobile Spares</span>
      </div>
      <div className="flex-1 mx-8">
        <div className="flex items-center bg-gray-100 rounded-lg px-4 py-2">
          <select className="bg-transparent text-gray-600 outline-none mr-2">
            <option>All categories</option>
            <option>New Arrivals</option>
            <option>Back Covers</option>
            <option>Batteries</option>
            <option>Charging Plates</option>
            <option>LCD Screens</option>
            <option>Power Switch</option>
            <option>SIM Trays</option>
          </select>
          <input type="text" placeholder="Search for products" className="flex-1 bg-transparent outline-none px-2" />
          <button className="text-purple-700 ml-2"><FaBars /></button>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <FaUser className="text-purple-700 text-xl cursor-pointer" />
        <div className="relative">
          <FaShoppingCart className="text-purple-700 text-xl cursor-pointer" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">0</span>
        </div>
      </div>
    </header>
  );
}
