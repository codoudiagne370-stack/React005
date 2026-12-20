import { Link } from 'react-router-dom'

export default function Accueil() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <div className="rounded-2xl bg-white px-7 py-14 text-center shadow-sm sm:px-14">
        <p className="font-semibold uppercase tracking-widest text-emerald-600">Bienvenue sur MonApp</p>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-950 sm:text-5xl">Découvrez notre catalogue</h1>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">Retrouvez une sélection d'articles informatiques, de périphériques et d'accessoires.</p>
        <Link to="/catalogue" className="mt-8 inline-flex rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700">Consulter le catalogue</Link>
      </div>
    </section>
  )
}
