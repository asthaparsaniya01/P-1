function Welcome() {
  return (
    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-indigo-700 mb-2">
        Welcome to React!
      </h2>

      <p className="text-gray-700">
        This is a functional component created using JSX.
      </p>

      <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded-lg transition duration-200">
        Get Started
      </button>
    </div>
  );
}

export default Welcome;
