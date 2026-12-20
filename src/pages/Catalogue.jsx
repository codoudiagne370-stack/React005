import { Link } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard'

export default function Catalogue({ articles }) {
  return (
    <main className="mx-auto max-w-5xl px-5 py-8 sm:py-10">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold text-gray-900">Notre Catalogue</h1>
        <Link to="/ajouter" className="rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700">+ Nouvel article</Link>
      </div>
      {articles.length === 0 ? <p className="rounded-lg bg-white p-6 text-gray-500">Aucun article pour le moment.</p> :
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{articles.map(article => <ArticleCard key={article.id} article={article} />)}</div>}
    </main>
  )
}
