import { motion } from 'motion/react';
import { Play, Download, Search, Filter, BookOpen, Share2, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Sermons() {
  const sermons = [
    { id: 1, title: "L'Amour qui pardonne", series: "Série: L'Évangile de Jean", date: "Dimanche dernier", preacher: "Pasteur Marc B.", duration: "45 min", image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=800" },
    { id: 2, title: "Bâtir sur le Roc", series: "Série: Fondements", date: "Il y a 2 semaines", preacher: "Pasteur Sarah M.", duration: "52 min", image: "https://images.unsplash.com/photo-1505436660142-b52e3919c01f?auto=format&fit=crop&q=80&w=800" },
    { id: 3, title: "La Prière qui déplace", series: "Série: Prière", date: "Il y a 3 semaines", preacher: "Pasteur Marc B.", duration: "48 min", image: "https://images.unsplash.com/photo-1445445290350-18a3b86e0b5b?auto=format&fit=crop&q=80&w=800" },
    { id: 4, title: "Faire des Disciples", series: "Série: Mission", date: "Il y a 1 mois", preacher: "Evangéliste Paul", duration: "60 min", image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800" },
    { id: 5, title: "L'Identité en Christ", series: "Spécial", date: "Il y a 1 mois", preacher: "Pasteur Sarah M.", duration: "40 min", image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800" },
    { id: 6, title: "Garder l'Espérance", series: "Spécial", date: "Il y a 2 mois", preacher: "Pasteur Marc B.", duration: "55 min", image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=800" },
    { id: 7, title: "La Grâce Abondante", series: "Série: Romains", date: "Il y a 2 mois", preacher: "Pasteur Marc B.", duration: "50 min", image: "https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206?auto=format&fit=crop&q=80&w=800" },
    { id: 8, title: "Triompher de la Peur", series: "Série: Fondements", date: "Il y a 3 mois", preacher: "Pasteur Sarah M.", duration: "47 min", image: "https://images.unsplash.com/photo-1510590337019-5ef8d3d32116?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="pt-24 pb-20 bg-[#f5f2ed] min-h-screen">
      {/* Header */}
      <div className="bg-soft-black text-white py-20 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold via-soft-black to-soft-black"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <BookOpen className="w-12 h-12 text-gold mx-auto mb-6" />
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">Sermons & Vidéothèque</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Plongez dans la Parole de Dieu. Nourrissez votre esprit avec nos derniers messages, séries d'enseignements et temps d'adoration, disponibles à tout moment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Featured Sermon */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl mb-16 flex flex-col md:flex-row group">
          <div className="md:w-1/2 relative overflow-hidden h-64 md:h-auto cursor-pointer">
            <img src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=1200" alt="Featured" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="w-20 h-20 bg-gold/90 backdrop-blur-sm rounded-full flex items-center justify-center text-soft-black shadow-2xl transform group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 ml-2" fill="currentColor"/>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <span className="inline-block bg-burgundy/10 text-burgundy text-xs font-bold uppercase tracking-widest px-3 py-1 rounded w-max mb-4">À la une</span>
            <h2 className="font-serif text-3xl font-bold mb-4 leading-tight">La Foi qui triomphe des tempêtes</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Dans ce message puissant, le pasteur aborde la réalité des épreuves et comment la foi ancrée en Christ nous permet non seulement de survivre, mais de prospérer au milieu des tempêtes de la vie.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <span className="font-bold text-soft-black">Pasteur Marc B.</span>
              <span className="text-gray-400 flex items-center gap-1"><Calendar className="w-4 h-4"/> 10 Mai 2024</span>
              <div className="flex gap-3 ml-auto">
                <button className="bg-gray-100 p-2 rounded-full hover:bg-gold hover:text-soft-black transition-colors"><Download className="w-5 h-5"/></button>
                <button className="bg-gray-100 p-2 rounded-full hover:bg-gold hover:text-soft-black transition-colors"><Share2 className="w-5 h-5"/></button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Rechercher un message, un thème..." 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-shadow"
            />
          </div>
          <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <button className="flex items-center space-x-2 bg-soft-black text-white px-5 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider whitespace-nowrap shadow-md">
              <Filter className="w-4 h-4" /> <span>Tous</span>
            </button>
            <select className="bg-gray-50 text-gray-700 border border-gray-200 px-5 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider outline-none focus:border-gold">
              <option>Séries</option>
              <option>L'Évangile de Jean</option>
              <option>Fondements</option>
              <option>Prière</option>
            </select>
            <select className="bg-gray-50 text-gray-700 border border-gray-200 px-5 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider outline-none focus:border-gold">
              <option>Prédicateurs</option>
              <option>Pasteur Marc B.</option>
              <option>Pasteur Sarah M.</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {sermons.map((sermon) => (
            <motion.div 
              key={sermon.id}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col cursor-pointer border border-gray-100"
            >
              <div className="relative aspect-video overflow-hidden">
                <img src={sermon.image} alt={sermon.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center text-soft-black shadow-lg transform scale-50 group-hover:scale-100 transition-transform duration-300">
                    <Play className="w-6 h-6 ml-1" fill="currentColor"/>
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                  {sermon.duration}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-[10px] font-bold text-burgundy uppercase tracking-widest mb-2 border-b border-gray-100 pb-2 w-max">{sermon.series}</p>
                <h3 className="font-serif text-xl font-bold leading-tight group-hover:text-gold transition-colors mb-4">{sermon.title}</h3>
                <div className="mt-auto flex items-center justify-between text-xs text-gray-500 font-medium">
                  <span>{sermon.preacher}</span>
                  <span>{sermon.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dummy */}
        <div className="flex justify-center items-center space-x-2">
          <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gold hover:text-gold transition-colors text-sm font-bold">&larr;</button>
          <button className="w-10 h-10 rounded-full bg-gold text-soft-black shadow-md flex items-center justify-center text-sm font-bold">1</button>
          <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gold hover:text-gold transition-colors text-sm font-bold">2</button>
          <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gold hover:text-gold transition-colors text-sm font-bold">3</button>
          <span className="text-gray-400">...</span>
          <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gold hover:text-gold transition-colors text-sm font-bold">&rarr;</button>
        </div>

      </div>
    </div>
  );
}
