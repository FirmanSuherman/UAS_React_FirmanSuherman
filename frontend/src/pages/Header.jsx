import { Link } from "react-router-dom";
import { MessageCircleIcon, UserIcon } from "lucide-react";

function Header() {
  return (
    
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/home"
          className="flex items-center gap-3 text-slate-100 font-bold text-xl"
        >
          <MessageCircleIcon className="w-7 h-7 text-cyan-400" />
          <span>FreeLife</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/home"
            className="text-slate-300 hover:text-cyan-400 transition-colors"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-slate-300 hover:text-cyan-400 transition-colors"
          >
            About
          </Link>

          <Link
            to="/guide"
            className="text-slate-300 hover:text-cyan-400 transition-colors"
          >
            Guide
          </Link>
        </nav>


      </div>
    </header>
  );
}

export default Header;