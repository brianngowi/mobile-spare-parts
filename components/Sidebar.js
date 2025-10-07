import { FaChevronRight } from 'react-icons/fa';

const categories = [
  'New Arrivals',
  'Back Covers',
  'Batteries',
  'Charging Plates',
  'LCD Screens',
  'Power Switch',
  'SIM Trays',
  'More Items'
];

export default function Sidebar() {
  return (
    <aside className="bg-white shadow-lg rounded-xl p-4 w-72 min-h-[400px]">
      <div className="font-bold text-lg mb-4 flex items-center gap-2">
        <span className="text-purple-700">SHOP BY CATEGORIES</span>
      </div>
      <ul className="space-y-2">
        {categories.map(cat => (
          <li key={cat} className="flex items-center justify-between px-2 py-2 hover:bg-gray-100 rounded cursor-pointer">
            <span className="text-gray-700">{cat}</span>
            <FaChevronRight className="text-gray-400" />
          </li>
        ))}
      </ul>
    </aside>
  );
}
