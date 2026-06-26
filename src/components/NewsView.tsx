import React from 'react';
import { Calendar, User, Clock, ArrowRight, ArrowLeft, BookOpen, Share2 } from 'lucide-react';
import { NEWS_DATA, NewsArticle } from '../data/overwatchData';

export default function NewsView() {
  const [selectedArticleId, setSelectedArticleId] = React.useState<string | null>(null);

  const selectedArticle = NEWS_DATA.find(article => article.id === selectedArticleId);

  const getCategoryBadgeClass = (category: NewsArticle['category']) => {
    switch (category) {
      case 'Actualización': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/60';
      case 'Guía': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/60';
      case 'Esports': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900/60';
      default: return 'bg-zinc-50 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700';
    }
  };

  if (selectedArticle) {
    // Reading Mode
    return (
      <div className="max-w-[850px] mx-auto px-4 sm:px-6 py-8 animate-fadeIn text-xs" id="news-reader-view">
        
        {/* Back Button */}
        <button
          onClick={() => setSelectedArticleId(null)}
          className="flex items-center gap-2 text-xs font-bold uppercase text-gray-500 hover:text-ow-orange dark:text-zinc-400 dark:hover:text-ow-orange transition-colors mb-6 cursor-pointer"
          id="news-back-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Noticias</span>
        </button>

        {/* Article Meta Header */}
        <div className="space-y-4">
          <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase font-bold border tracking-wider ${getCategoryBadgeClass(selectedArticle.category)}`}>
            {selectedArticle.category}
          </span>

          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white uppercase leading-tight tracking-tight">
            {selectedArticle.title}
          </h1>

          {/* Publisher stats */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-zinc-400 font-semibold border-b border-gray-100 dark:border-zinc-800 pb-5">
            <div className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-ow-orange" />
              <span>Por {selectedArticle.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{selectedArticle.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{selectedArticle.readTime}</span>
            </div>
          </div>
        </div>

        {/* Article Summary Quote */}
        <div className="my-6 p-4 rounded-xl border-l-4 border-ow-orange bg-gray-50 dark:bg-zinc-900/60 font-medium text-gray-600 dark:text-zinc-300 leading-relaxed italic text-sm">
          {selectedArticle.summary}
        </div>

        {/* Main Article Content */}
        <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-zinc-200 text-sm leading-relaxed space-y-4 font-medium">
          {selectedArticle.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Footer Share Affordance */}
        <div className="border-t border-gray-100 dark:border-zinc-800 mt-8 pt-6 flex justify-between items-center text-xs">
          <span className="font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1">
            <BookOpen className="w-4 h-4 text-ow-orange" />
            Overwatch Hub Prensa
          </span>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert('Enlace del artículo copiado al portapapeles!');
            }}
            className="flex items-center gap-1.5 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 hover:border-ow-orange hover:text-ow-orange px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Compartir</span>
          </button>
        </div>

      </div>
    );
  }

  // Grid list view
  return (
    <div className="space-y-8 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn" id="news-catalog-view">
      
      {/* Title */}
      <div className="border-b border-gray-200 dark:border-zinc-800 pb-5">
        <h1 className="font-display text-2xl sm:text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
          Noticias, Guías y Parches
        </h1>
        <p className="text-gray-500 dark:text-zinc-400 text-sm mt-1">
          Mantente al día con los últimos comunicados de balance, guías tácticas del circuito competitivo y novedades oficiales.
        </p>
      </div>

      {/* News List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {NEWS_DATA.map((article) => (
          <article 
            key={article.id}
            onClick={() => setSelectedArticleId(article.id)}
            className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-5 shadow-xs hover:shadow-md hover:border-ow-orange/50 transition-all cursor-pointer flex flex-col justify-between"
            id={`news-card-${article.id}`}
          >
            <div className="space-y-4">
              {/* Category Badging */}
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold border tracking-wider ${getCategoryBadgeClass(article.category)}`}>
                  {article.category}
                </span>
                <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-semibold flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {article.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-base font-black text-gray-900 dark:text-white uppercase leading-snug tracking-tight hover:text-ow-orange transition-colors">
                {article.title}
              </h3>

              {/* Summary */}
              <p className="text-xs text-gray-500 dark:text-zinc-400 font-medium leading-relaxed line-clamp-3">
                {article.summary}
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-zinc-800/60 flex items-center justify-between text-xs font-semibold text-gray-400 dark:text-zinc-500">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedArticleId(article.id);
                }}
                className="flex items-center gap-1 text-xs font-bold uppercase text-ow-orange hover:text-ow-dark dark:hover:text-white transition-colors"
              >
                <span>Leer más</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

    </div>
  );
}
