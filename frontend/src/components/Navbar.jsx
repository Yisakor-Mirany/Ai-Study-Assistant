import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? "text-brand-600" : "text-gray-600 hover:text-brand-600"
    }`;

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
      <div className="container mx-auto max-w-4xl px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-brand-600 text-lg">
          <span className="text-xl">🧠</span>
          AI Study Assistant
        </Link>
        <nav className="flex items-center gap-6">
          <NavLink to="/" end className={linkClass}>
            New Study
          </NavLink>
          <NavLink to="/sessions" className={linkClass}>
            My Sessions
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
