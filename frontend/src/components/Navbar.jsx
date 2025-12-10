import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="backdrop-blur-xl bg-secondary/60 border-b border-primary/20 fixed w-full top-0 left-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold text-primary tracking-wide">
          UrbanRoute
        </Link>

        {/* Menu */}
        <div className="flex gap-6 text-gray-300 font-medium">
          <Link 
            to="/" 
            className="hover:text-primary transition duration-200"
          >
            Home
          </Link>

          <Link 
            to="/carpool" 
            className="hover:text-primary transition duration-200"
          >
            Carpool
          </Link>

          <Link 
            to="/dashboard" 
            className="hover:text-primary transition duration-200"
          >
            Dashboard
          </Link>

          <Link 
            to="/login" 
            className="hover:text-primary transition duration-200"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
