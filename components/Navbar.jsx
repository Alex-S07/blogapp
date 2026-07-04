export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="text-2xl font-bold text-blue-600">
           Blog
        </h1>

        <div className="space-x-5">
          <a href="/">Home</a>
          <a href="#posts">Posts</a>
        </div>
      </div>
    </nav>
  );
}