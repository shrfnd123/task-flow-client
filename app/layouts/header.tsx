export default function Header() {
  return (
    <nav className="fixed top-0 left-0 w-full glass-effect shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="flex items-center gap-3 text-4xl font-bold gradient-text text-gray-400">
          TaskFlow
        </h1>
        <ul className="hidden md:flex space-x-8 font-semibold text-gray-700">
          <li>
            <a href="#home" className="hover:text-blue-900 relative group">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 group-hover:w-full transition-all duration-300"></span>
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-900 relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 group-hover:w-full transition-all duration-300"></span>
            </a>
          </li>
          <li>
            <a href="#features" className="hover:text-blue-900 relative group">
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 group-hover:w-full transition-all duration-300"></span>
            </a>
          </li>
        </ul>
        <button className="md:hidden text-3xl text-blue-900">☰</button>
      </div>
    </nav>
  );
}
