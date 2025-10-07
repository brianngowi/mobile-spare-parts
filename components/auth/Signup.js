export default function Signup() {
  // Placeholder for signup UI
  return (
    <form className="bg-white shadow-xl rounded-xl p-8 max-w-sm mx-auto flex flex-col gap-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Sign Up</h2>
      <input type="text" placeholder="Name" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
      <input type="email" placeholder="Email" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
      <input type="password" placeholder="Password" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
      <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg shadow hover:from-blue-600 hover:to-blue-700 transition-colors duration-150 w-full">Sign Up</button>
    </form>
  );
}
