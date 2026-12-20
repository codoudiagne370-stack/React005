import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass = ({ isActive }) => `text-sm transition hover:text-emerald-400 ${isActive ? 'text-emerald-400' : 'text-gray-200'}`
  return (
    <header className="bg-slate-950 text-white shadow-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="text-xl font-bold text-emerald-400">MonApp</NavLink>
        <div className="flex items-center gap-6">
          <NavLink to="/" className={linkClass}>Accueil</NavLink>
          <NavLink to="/catalogue" className={linkClass}>Catalogue</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </div>
      </nav>
    </header>
  )
}

