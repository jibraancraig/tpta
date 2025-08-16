export default function TestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-4">
          Test Page Working! 🎉
        </h1>
        <p className="text-lg text-blue-600">
          If you can see this, React is working properly.
        </p>
        <div className="mt-8 p-4 bg-white rounded-lg shadow">
          <p className="text-gray-800">
            Current time: {new Date().toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  )
}
