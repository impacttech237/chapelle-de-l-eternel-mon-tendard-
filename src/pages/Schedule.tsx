import { Calendar as CalendarIcon, Clock, MapPin, Users, Flame, BookOpen, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function Schedule() {
  const weeklyEvents = [
    { day: "Dimanche", title: "Culte d'Adoration et Célébration", time: "10:00 - 12:30", location: "Sanctuaire Principal", icon: Star, color: "text-gold", desc: "Le point d'orgue de notre semaine. Temps de louange fervente, d'adoration profonde et de partage de la Parole révélée. Programme spécial pour les enfants en parallèle." },
    { day: "Mardi", title: "École Biblique & Discipolat", time: "18:30 - 20:00", location: "Salle Annexe / Zoom", icon: BookOpen, color: "text-blue-500", desc: "Étude systématique et approfondie des écritures pour bâtir des fondements solides et grandir spirituellement." },
    { day: "Vendredi", title: "Nuit de Prière & Intercession", time: "19:00 - 21:00", location: "Sanctuaire Principal", icon: Flame, color: "text-burgundy", desc: "Temps spécifique dédié au combat spirituel, à l'intercession pour les nations, l'église et les besoins personnels." },
    { day: "Samedi", title: "Impact Jeunesse", time: "15:00 - 17:00", location: "Salle des Jeunes", icon: Users, color: "text-green-500", desc: "Rencontre dynamique pour la jeunesse (15-25 ans). Ateliers, discussions, musique et moments ludiques centrés sur Christ." }
  ];

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <CalendarIcon className="w-12 h-12 text-burgundy mx-auto mb-6" />
          <h1 className="font-serif text-5xl font-bold mb-6">Agenda de la Maison</h1>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            L'église primitive persévérait dans l'enseignement, dans la communion fraternelle, et dans les prières. Découvrez nos temps de rassemblement.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Weekly Schedule */}
          <div className="lg:w-2/3">
            <h2 className="font-serif text-3xl font-bold mb-8 border-b border-gray-100 pb-4">Programme Hebdomadaire</h2>
            <div className="space-y-6">
              {weeklyEvents.map((evt, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="bg-[#f5f2ed] p-6 md:p-8 rounded-3xl border border-transparent hover:border-gold transition-colors flex flex-col md:flex-row gap-6 items-start"
                >
                  <div className="md:w-1/4 shrink-0">
                    <span className="inline-block bg-white text-soft-black font-bold uppercase tracking-widest text-xs px-4 py-2 rounded-lg shadow-sm w-full text-center border border-gray-200">
                      {evt.day}
                    </span>
                    <div className={`mt-4 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sm mx-auto ${evt.color}`}>
                      <evt.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="md:w-3/4 space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-soft-black">{evt.title}</h3>
                    <p className="text-gray-600 leading-relaxed font-light">{evt.desc}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider text-gray-500 pt-4 mt-2 border-t border-gray-200/60">
                      <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-md shadow-sm"><Clock className="w-4 h-4 text-gold"/> {evt.time}</div>
                      <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-md shadow-sm"><MapPin className="w-4 h-4 text-gold"/> {evt.location}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Upcoming Special Events & Announcements */}
          <div className="lg:w-1/3 space-y-8">
            <div className="bg-soft-black text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
              
              <h3 className="font-serif text-2xl font-bold mb-6 flex items-center gap-3">
                <Star className="w-6 h-6 text-gold fill-gold" />
                Événements Spéciaux
              </h3>
              
              <div className="space-y-6 relative z-10">
                <div className="group cursor-pointer">
                  <div className="flex gap-4">
                    <div className="w-16 shrink-0 text-center border-r border-white/20 pr-4">
                      <span className="block text-gold text-xs font-bold uppercase">Juin</span>
                      <span className="block text-2xl font-serif font-bold">12</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 group-hover:text-gold transition-colors">Retraite Spirituelle Annuelle</h4>
                      <p className="text-white/60 text-sm">3 jours de mise à part dans la présence de Dieu. Domaine de l'Espérance.</p>
                      <span className="inline-block mt-2 text-xs font-bold uppercase tracking-widest text-burgundy bg-white/90 px-2 py-1 rounded">Inscriptions Ouvertes</span>
                    </div>
                  </div>
                </div>
                
                <div className="h-px w-full bg-white/10" />

                <div className="group cursor-pointer">
                  <div className="flex gap-4">
                    <div className="w-16 shrink-0 text-center border-r border-white/20 pr-4">
                      <span className="block text-gold text-xs font-bold uppercase">Juil</span>
                      <span className="block text-2xl font-serif font-bold">04</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1 group-hover:text-gold transition-colors">Culte de Baptêmes</h4>
                      <p className="text-white/60 text-sm">Célébration des nouveaux croyants qui s'engagent dans les eaux du baptême.</p>
                    </div>
                  </div>
                </div>
              </div>

              <button className="mt-8 w-full border border-white/30 hover:border-gold hover:bg-gold hover:text-soft-black text-white py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2">
                Calendrier Complet <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-gold/10 border border-gold/20 p-8 rounded-3xl">
              <h3 className="font-sans text-xs font-bold text-burgundy uppercase tracking-widest mb-3">Cellules de Maison</h3>
              <p className="text-soft-black font-serif text-xl font-bold mb-4">L'Église dans les maisons</p>
              <p className="text-gray-700 text-sm mb-6 leading-relaxed">
                Chaque jeudi soir, nous nous réunissons par petits groupes dans différents quartiers de la ville pour partager, prier et vivre la communion fraternelle de proximité.
              </p>
              <button className="text-sm font-bold uppercase tracking-wider text-burgundy hover:text-soft-black transition-colors flex items-center gap-2 border-b border-burgundy pb-1 hover:border-soft-black">
                Trouver un groupe près de chez vous <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
