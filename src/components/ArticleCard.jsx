import { Link } from 'react-router-dom'

export default function ArticleCard({ article }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">{article.categorie}</span>
      <h2 className="mt-4 text-lg font-bold text-gray-900">{article.nom}</h2>
      <p className="mt-2 text-gray-600">{article.prix.toLocaleString('fr-FR')} FCFA</p>
      <Link to={`/article/${article.id}`} className="mt-5 block rounded-lg bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-700">Voir les détails</Link>
    </article>
  )
}
