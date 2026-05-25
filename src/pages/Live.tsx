import { motion } from 'motion/react';
import { MessageCircle, Heart, Share2, CalendarClock, Download, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Live() {
  return (
    <div className="min-h-screen bg-soft-black text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 pt-8">
        
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Main Video Area */}
          <div className="lg:w-2/3 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-4 h-4 bg-red-600 rounded-full animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.8)]" />
                <h1 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-wide">Culte en Direct</h1>
              </div>
              <span className="text-soft-black text-center text-sm font-bold uppercase tracking-widest px-4 py-1.5 bg-gold rounded-full shadow-lg inline-block w-max">Dimanche 10h00</span>
            </div>
            
            <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 group">
              {/* Replace with actual video embed */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1549488344-c1899121a973?auto=format&fit=crop&q=80&w=1200" alt="Stream Preview" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="text-center z-10 px-4">
                  <p className="text-2xl font-serif mb-3 font-bold">Le culte commencera bientôt</p>
                  <p className="text-white/80">Préparez vos cœurs à recevoir Sa parole.</p>
                </div>
              </div>

              {/* Viewer Count Badge Overlay */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center space-x-2 text-sm z-20">
                <Heart className="w-4 h-4 text-burgundy fill-burgundy" />
                <span className="font-bold">1,245 spectateurs</span>
              </div>
            </div>
            
            <div className="mt-8 bg-white/5 border border-white/10 p-6 sm:p-8 rounded-3xl backdrop-blur-sm">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-serif font-bold mb-3 leading-tight">Message: "La Puissance de la Résurrection"</h2>
                  <p className="text-white/70 text-lg mb-4">Par Pasteur Marc B.</p>
                  <span className="inline-block bg-white/10 text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-md">Série: Triompher par la Foi</span>
                </div>
                <div className="flex flex-col space-y-3 shrink-0 w-full md:w-auto">
                  <Link to="/give" className="bg-burgundy hover:bg-red-800 text-white px-6 py-3 md:py-2.5 rounded-xl text-center text-sm font-bold uppercase tracking-wider transition-colors shadow-lg">
                    Faire une offrande
                  </Link>
                  <Link to="/prayer" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 md:py-2.5 rounded-xl text-center text-sm font-bold uppercase tracking-wider transition-colors">
                    Demander la prière
                  </Link>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-6 pt-6 mt-6 border-t border-white/10 text-sm font-semibold uppercase tracking-wider text-white/80">
                <button className="flex items-center space-x-2 hover:text-gold transition-colors">
                  <Heart className="w-5 h-5" /> <span>J'aime (342)</span>
                </button>
                <button className="flex items-center space-x-2 hover:text-gold transition-colors">
                  <Share2 className="w-5 h-5" /> <span>Partager</span>
                </button>
                <button className="flex items-center space-x-2 hover:text-gold transition-colors">
                  <Download className="w-5 h-5" /> <span>Notes (PDF)</span>
                </button>
              </div>
            </div>

            {/* Upcoming Streams */}
            <div className="mt-12">
              <h3 className="font-serif text-2xl font-bold mb-6 flex items-center gap-3">
                <CalendarClock className="w-6 h-6 text-gold" />
                Prochains Directs
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-start gap-4 hover:bg-white/10 transition-colors cursor-pointer">
                  <div className="bg-burgundy text-white p-3 rounded-xl text-center min-w-[70px]">
                    <span className="block text-sm font-bold uppercase">Ven</span>
                    <span className="block text-2xl font-serif">14</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Soirée de Prière</h4>
                    <p className="text-white/60 text-sm leading-relaxed">19:00 - Intercession et délivrance prophétique</p>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-start gap-4 hover:bg-white/10 transition-colors cursor-pointer">
                  <div className="bg-soft-black border border-white/20 text-white p-3 rounded-xl text-center min-w-[70px]">
                    <span className="block text-sm font-bold uppercase">Dim</span>
                    <span className="block text-2xl font-serif">16</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Culte Dominical</h4>
                    <p className="text-white/60 text-sm leading-relaxed">10:00 - Célébration, louange et enseignement</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar / Chat & Interactions */}
          <div className="lg:w-1/3 flex flex-col h-[700px] border border-white/10 bg-white/5 rounded-3xl overflow-hidden shadow-xl mt-8 lg:mt-0">
            {/* Tabs for Sidebar */}
            <div className="flex border-b border-white/10 bg-black/20">
              <button className="flex-1 py-4 text-sm font-bold uppercase tracking-wider text-gold border-b-2 border-gold bg-white/5">
                Chat Live
              </button>
              <button className="flex-1 py-4 text-sm font-bold uppercase tracking-wider text-white/50 hover:text-white/80 transition-colors">
                Bible
              </button>
            </div>
            
            <div className="p-4 bg-black/20 text-center border-b border-white/5">
              <span className="inline-block bg-green-500/20 text-green-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Chat Ouvert
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              <div className="text-sm">
                <span className="font-bold text-gold">Modérateur:</span> Bienvenue à tous dans la présence de Dieu ! N'hésitez pas à partager d'où vous nous suivez ce matin.
              </div>
              <div className="text-sm">
                 <span className="font-bold text-gray-300">Marie T.:</span> Bonjour depuis Paris ! Je suis bénie par ce moment d'adoration.
              </div>
              <div className="text-sm">
                 <span className="font-bold text-gray-300">Marc S.:</span> Amen ! Alléluia !
              </div>
              <div className="text-sm bg-white/10 p-3 rounded-lg border border-white/20 shadow-inner">
                 <span className="font-bold text-burgundy">Pasteur Marc:</span> La foi vient de ce qu'on entend, et ce qu'on entend vient de la parole de Christ. (Romains 10:17)
              </div>
              <div className="text-sm">
                 <span className="font-bold text-gray-300">Lucile B.:</span> Seigneur, parle à mon cœur aujourd'hui. 🙏
              </div>
              <div className="text-sm">
                 <span className="font-bold text-gray-300">Famille K.:</span> Salutations depuis le Canada !
              </div>
            </div>
            
            <div className="p-4 bg-white/5 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-soft-black font-bold text-xs shrink-0">
                  MOI
                </div>
                <input 
                  type="text" 
                  placeholder="Dites Amen..." 
                  className="w-full bg-black/40 border border-white/20 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all" 
                />
              </div>
              <p className="text-center text-[10px] text-white/40 uppercase tracking-widest mt-3">
                Soyez respectueux dans le chat
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
