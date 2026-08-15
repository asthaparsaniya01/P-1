import Welcome from "./Component/Welcome";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 text-center">
        <h1 className="text-4xl font-bold text-indigo-600 mb-4">
          React Application
        </h1>

        <p className="text-gray-600 mb-6">
          A simple React application using JSX and functional components.
        </p>

        <Welcome />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-600">Node.js</h3>
            <p className="text-sm text-gray-600 mt-1">JavaScript runtime</p>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="font-semibold text-green-600">JSX</h3>
            <p className="text-sm text-gray-600 mt-1">HTML-like syntax</p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <h3 className="font-semibold text-purple-600">React</h3>
            <p className="text-sm text-gray-600 mt-1">UI library</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
