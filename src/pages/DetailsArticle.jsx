import { Link, useParams } from 'react-router-dom'

export default function DetailsArticle({ articles }) {
  const { id } = useParams()
  const article = articles.find(item => item.id === Number(id))
  if (!article) return <main className="mx-auto max-w-2xl px-5 py-12"><div className="rounded-xl bg-white p-7 shadow-sm"><h1 className="text-xl font-bold">Article introuvable</h1><Link to="/catalogue" className="mt-5 inline-block text-emerald-700 hover:underline">← Retour au catalogue</Link></div></main>
  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <article className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">
        <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold uppercase text-emerald-700">{article.categorie}</span>
        <h1 className="mt-5 text-2xl font-extrabold text-gray-950">{article.nom}</h1>
        <p className="mt-3 text-xl font-semibold text-emerald-700">{article.prix.toLocaleString('fr-FR')} FCFA</p>
        <hr className="my-7 border-gray-100" />
        <p className="leading-7 text-gray-600">{article.description || 'Aucune description disponible.'}</p>
        <Link to="/catalogue" className="mt-8 inline-block font-semibold text-emerald-700 hover:underline">← Retour au catalogue</Link>
      </article>
    </main>
  )
}
