import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const initialForm = { nom: '', categorie: 'Informatique', prix: '', description: '' }

export default function ArticleForm({ onAdd }) {
  const [form, setForm] = useState(initialForm)
  const [erreur, setErreur] = useState('')
  const navigate = useNavigate()
  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.nom.trim() || !form.prix || Number(form.prix) <= 0 || !form.description.trim()) {
      setErreur('Veuillez remplir tous les champs avec des informations valides.')
      return
    }
    onAdd({ ...form, nom: form.nom.trim(), prix: Number(form.prix), id: Date.now() })
    setForm(initialForm)
    navigate('/catalogue')
  }

  return (
    <main className="mx-auto max-w-xl px-5 py-8 sm:py-10">
      <form onSubmit={handleSubmit} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-7 text-2xl font-extrabold text-gray-900">Ajouter un nouvel article</h1>
        {erreur && <p role="alert" className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{erreur}</p>}
        <div className="space-y-5">
          <label className="block text-sm font-medium text-gray-700">Nom de l'article
            <input name="nom" value={form.nom} onChange={handleChange} placeholder="Ex: Souris" className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" />
          </label>
          <label className="block text-sm font-medium text-gray-700">Catégorie
            <select name="categorie" value={form.categorie} onChange={handleChange} className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100">
              <option>Informatique</option><option>Périphériques</option><option>Accessoires</option>
            </select>
          </label>
          <label className="block text-sm font-medium text-gray-700">Prix (en FCFA)
            <input name="prix" type="number" min="1" value={form.prix} onChange={handleChange} placeholder="Ex: 15000" className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" />
          </label>
          <label className="block text-sm font-medium text-gray-700">Description
            <textarea name="description" rows="4" value={form.description} onChange={handleChange} placeholder="Caractéristiques principales..." className="mt-2 w-full resize-y rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" />
          </label>
        </div>
        <div className="mt-7 flex items-center justify-end gap-4">
          <button type="button" onClick={() => navigate('/catalogue')} className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-950">Annuler</button>
          <button type="submit" className="rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700">Enregistrer l'article</button>
        </div>
      </form>
    </main>
  )
}
