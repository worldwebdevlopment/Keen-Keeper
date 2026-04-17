const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-gray-200">404</h1>
        <h2 className="text-4xl font-semibold text-gray-800 mt-4">Page Not Found</h2>
        <p className="text-gray-600 mt-3 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a
          href="/"
          className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-medium hover:bg-emerald-700 transition inline-block"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;