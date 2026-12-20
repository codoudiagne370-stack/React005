import Navbar from './components/Navbar.jsx';
import { useState } from 'react';
import Accueil from './pages/Accueil.jsx';
import Catalogue from './pages/Catalogue.jsx';
import Contact from './pages/Contact.jsx';
import DetailsArticle from './pages/DetailsArticle.jsx';
import ArticleForm from './pages/ArticleForm.jsx';
import articlesInitiaux from './articles.js';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';


function Application() {
  const [articles, setArticles] = useState(articlesInitiaux)
  const ajouterArticle = (nouvelArticle) => setArticles(precedents => [...precedents, nouvelArticle])
  return <div className="min-h-screen bg-gray-100"><Navbar /><Routes>
    <Route path="/" element={<Accueil />} />
    <Route path="/catalogue" element={<Catalogue articles={articles} />} />
    <Route path="/article/:id" element={<DetailsArticle articles={articles} />} />
    <Route path="/ajouter" element={<ArticleForm onAdd={ajouterArticle} />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></div>
}

export default function App() { return <BrowserRouter><Application /></BrowserRouter> }

