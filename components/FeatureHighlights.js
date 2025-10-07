import { FaTruck, FaSync, FaShieldAlt, FaHeadset } from 'react-icons/fa';

const features = [
  { icon: <FaTruck />, title: 'DELIVERY IN 24H' },
  { icon: <FaSync />, title: 'WEEKLY RESTOCK' },
  { icon: <FaShieldAlt />, title: 'QUALITY GUARANTEE' },
  { icon: <FaHeadset />, title: 'CUSTOMER SUPPORT' }
];

export default function FeatureHighlights() {
  return (
    <section className="flex justify-around items-center py-6 bg-white shadow rounded-xl mt-8">
      {features.map(f => (
        <div key={f.title} className="flex flex-col items-center gap-2">
          <span className="text-purple-700 text-3xl">{f.icon}</span>
          <span className="font-bold text-gray-700 text-sm">{f.title}</span>
        </div>
      ))}
    </section>
  );
}
