import { motion } from 'motion/react';
import { Target, Shield, Flame, BookOpen, Heart, Users, Compass, ChevronRight, CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const timeline = [
  { year: "2005", title: "Les Premiers Pas",          desc: "Un petit groupe de prière réuni dans le salon du Pasteur Marc. 12 personnes, un fardeau ardent pour le réveil de la ville." },
  { year: "2007", title: "La Première Salle",          desc: "Le groupe ayant triplé, nous avons loué notre première salle municipale. Dieu ajoutait chaque semaine de nouvelles âmes." },
  { year: "2010", title: "Structure & Départements",   desc: "Création de la louange, de la jeunesse et de l'école du dimanche. La vision nationale commence à prendre forme." },
  { year: "2012", title: "Notre Bâtiment",              desc: "Par un miracle financier — soutenu par la foi de toute l'assemblée — l'église acquiert son bâtiment actuel." },
  { year: "2018", title: "500 Membres & Plantation",   desc: "La famille atteint 500 membres réguliers issus de 50+ nations. Nous plantons notre première église-fille." },
  { year: "Aujourd'hui", title: "Vers l'Avenir",        desc: "Toujours en croissance, toujours en feu. Nous croyons au prochain grand réveil dans notre ville et dans nos nations." },
];

const beliefs = [
  { icon: BookOpen, title: "Les Saintes Écritures",    text: "La Bible est la Parole inspirée et infaillible de Dieu. Elle est la seule règle absolue de notre foi et de notre vie chrétienne." },
  { icon: Flame,    title: "La Sainte Trinité",         text: "Nous croyons en un seul Dieu éternellement existant en trois personnes : le Père, le Fils (Jésus-Christ) et le Saint-Esprit." },
  { icon: Heart,    title: "Le Salut par la Grâce",     text: "Le salut est un don gratuit de Dieu, obtenu non par nos œuvres, mais par la foi en l'œuvre rédemptrice de Jésus à la croix." },
  { icon: Star,     title: "Le Saint-Esprit",           text: "Nous croyons au ministère actif du Saint-Esprit qui baptise, régénère, sanctifie et équipe les croyants de ses dons spirituels." },
  { icon: Users,    title: "L'Église, Corps de Christ", text: "L'Église n'est pas un bâtiment mais le corps vivant de Christ, appelé à se rassembler, à grandir et à impacter le monde." },
  { icon: Shield,   title: "Le Retour de Christ",       text: "Nous croyons au retour glorieux et imminent de Jésus-Christ pour rapporter son Église dans la gloire éternelle du Père." },
];

export function About() {
  return (
    <div className="bg-white min-h-screen">

      {/* ======================================================
          HERO
      ====================================================== */}
      <div className="relative bg-soft-black text-white py-36 px-4 overflow-hidden">
        <div className="absolute inset-0 cross-pattern opacity-30" />
        <img
          src="https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206?auto=format&fit=crop&q=80&w=2000"
          alt="Église"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black/60 via-transparent to-soft-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[100px]" />

        <div className="max-w-4xl mx-auto text-center relative z-10 mt-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold/20 text-gold font-bold uppercase tracking-widest text-xs mb-6 border border-gold/40">
              Histoire & Identité
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8 text-white leading-tight">
              Une Église Fondée sur <br />
              <span className="text-gold italic">Jésus-Christ</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/65 font-light leading-relaxed max-w-3xl mx-auto">
              Depuis 2005, la Chapelle de l'Eternel Mon Étendard poursuit une seule passion : voir les vies transformées par la puissance de l'Évangile.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ======================================================
          HISTORY
      ====================================================== */}
      <div className="bg-[#f5f2ed] py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2 relative"
            >
              <div className="absolute -inset-4 border-2 border-burgundy/30 rounded-[3rem] -rotate-2" />
              <img
                src="https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206?auto=format&fit=crop&q=80&w=800"
                alt="Bâtiment de l'église"
                className="relative rounded-[3rem] shadow-2xl w-full h-[480px] object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2 space-y-6"
            >
              <p className="text-gold font-bold uppercase tracking-widest text-sm">Notre Histoire</p>
              <h2 className="font-serif text-4xl font-bold leading-tight">
                D'un salon à une famille de <span className="text-burgundy italic">500 âmes</span>
              </h2>
              <p className="text-gray-700 leading-relaxed">
                L'église a débuté par un petit groupe de prière réuni dans le salon du Pasteur Marc en septembre 2005. Poussés par un fardeau ardent pour le réveil spirituel dans notre région, ces quelques familles se réunissaient chaque semaine avec foi et persévérance.
              </p>
              <p className="text-gray-700 leading-relaxed">
                En l'espace de deux ans, le groupe a grandi au point de devoir louer une salle municipale. Dieu ajoutait chaque semaine de nouvelles âmes. En 2012, un miracle financier a permis à toute l'assemblée d'acquérir son propre bâtiment.
              </p>
              <p className="text-gray-700 leading-relaxed font-medium">
                Aujourd'hui, nous sommes une communauté diverse de plus de 500 personnes issues de 50+ nations, unis par un même Esprit et une même vision : glorifier Dieu et bâtir Sa maison.
              </p>
              <div className="grid grid-cols-3 gap-5 pt-2">
                {[{ n: '500+', l: 'Membres' }, { n: '50+', l: 'Nations' }, { n: '19', l: 'Années' }].map((s, i) => (
                  <div key={i} className="text-center bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                    <p className="font-serif text-3xl font-bold text-burgundy">{s.n}</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ======================================================
          TIMELINE
      ====================================================== */}
      <div className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold font-bold uppercase tracking-widest text-sm mb-4">Nos Jalons</p>
            <h2 className="font-serif text-4xl font-bold">La Trace de la Fidélité de Dieu</h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">Chaque étape de notre histoire porte l'empreinte de la grâce de l'Éternel.</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-burgundy/20 to-transparent hidden md:block" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-6 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className={`md:w-5/12 ${i % 2 === 1 ? 'md:text-right' : ''}`}>
                    <div className="bg-[#f5f2ed] rounded-3xl p-7 border border-gray-200 hover:border-gold transition-colors group cursor-default">
                      <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-burgundy transition-colors">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex md:w-2/12 justify-center">
                    <div className="w-14 h-14 rounded-full bg-soft-black border-4 border-gold text-gold flex items-center justify-center font-bold text-xs text-center shadow-lg animate-divine-glow shrink-0">
                      {item.year === "Aujourd'hui" ? <span className="text-[9px] leading-tight text-center px-1">Auj.</span> : `'${item.year.slice(-2)}`}
                    </div>
                  </div>
                  <div className="hidden md:block md:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          VISION / MISSION / VALUES
      ====================================================== */}
      <div className="py-24 bg-[#f5f2ed] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold mb-4">Notre ADN Spirituel</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Les piliers sur lesquels notre foi et notre ministère reposent.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-10 bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div className="w-20 h-20 bg-[#f5f2ed] rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-gold transition-colors">
                <Compass className="w-10 h-10 text-burgundy group-hover:text-soft-black transition-colors" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Notre Vision</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                Être une église spirituellement influente, un phare d'espérance rayonnant la lumière de Christ dans notre ville, formant des disciples consacrés et préparés pour le retour du Seigneur.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-10 bg-burgundy border border-red-900 rounded-[2rem] shadow-2xl md:-translate-y-8 text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="w-20 h-20 bg-black/20 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
                <Target className="w-10 h-10 text-gold" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-gold relative z-10">Notre Mission</h3>
              <p className="text-white/90 leading-relaxed text-sm relative z-10">
                Amener les hommes et les femmes non sauvés à une relation personnelle salvatrice avec Jésus-Christ, et les équiper au moyen de la Parole enseignée pour qu'ils deviennent de véritables disciples accomplis.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-10 bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow group"
            >
              <div className="w-20 h-20 bg-[#f5f2ed] rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-gold transition-colors">
                <Shield className="w-10 h-10 text-burgundy group-hover:text-soft-black transition-colors" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">Nos Valeurs</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                L'intégrité biblique inébranlable, l'amour fraternel authentique, l'excellence dans le service, et la ferveur constante dans l'adoration et la prière.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ======================================================
          TWO MANDATES — for the lost & the faithful
      ====================================================== */}
      <div className="py-24 bg-soft-black text-white relative overflow-hidden">
        <div className="absolute inset-0 cross-pattern opacity-30" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold/4 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-burgundy/10 rounded-full blur-[80px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold font-bold uppercase tracking-widest text-sm mb-4">Notre Double Appel</p>
            <h2 className="font-serif text-4xl font-bold">Un Cœur pour <span className="text-gold italic">Tous</span></h2>
            <p className="text-white/50 max-w-2xl mx-auto mt-4 font-light">
              Nous n'avons pas choisi entre évangélisation et discipolat. Nous croyons aux deux, avec la même ardeur.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Heart,
                color: 'text-gold',
                borderHover: 'hover:border-gold/40',
                iconBg: 'bg-gold/10 border-gold/20',
                title: 'Pour les Non-Croyants',
                titleColor: 'text-gold',
                text: 'Nous croyons que chaque personne mérite d\'entendre l\'Évangile avec clarté et amour. Nos cultes sont conçus pour être accessibles et accueillants, sans jargon religieux incompréhensible.',
                items: [
                  'Des messages clairs et accessibles pour les nouveaux visiteurs',
                  'Une équipe d\'accueil formée et chaleureuse',
                  'Des groupes Alpha pour les questions existentielles',
                  'Un suivi pastoral personnalisé après une décision de foi',
                ],
                checkColor: 'text-gold',
              },
              {
                icon: Flame,
                color: 'text-red-300',
                borderHover: 'hover:border-burgundy/40',
                iconBg: 'bg-burgundy/10 border-burgundy/20',
                title: 'Pour les Croyants',
                titleColor: 'text-red-300',
                text: 'Donner sa vie à Christ n\'est pas la fin du voyage mais le début. Notre passion est de former des disciples matures, enracinés dans la Parole et brûlant du feu du Saint-Esprit.',
                items: [
                  'Enseignements bibliques profonds chaque semaine',
                  'École de formation et de théologie pratique',
                  'Groupes de cellules pour la croissance intime',
                  'Implication dans un ministère selon vos dons',
                ],
                checkColor: 'text-red-400',
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`bg-white/5 border border-white/10 ${card.borderHover} rounded-3xl p-10 transition-colors`}
              >
                <div className={`w-16 h-16 rounded-full ${card.iconBg} border flex items-center justify-center mb-8`}>
                  <card.icon className={`w-8 h-8 ${card.color}`} />
                </div>
                <h3 className={`font-serif text-3xl font-bold mb-4 ${card.titleColor}`}>{card.title}</h3>
                <p className="text-white/65 leading-relaxed mb-7">{card.text}</p>
                <ul className="space-y-3">
                  {card.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle className={`w-5 h-5 ${card.checkColor} shrink-0 mt-0.5`} />
                      <span className="text-white/65 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ======================================================
          BELIEFS
      ====================================================== */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold mb-4">Ce Que Nous Croyons</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Les vérités fondamentales de notre foi chrétienne évangélique.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {beliefs.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="flex gap-5 p-7 bg-[#f5f2ed] rounded-2xl hover:shadow-md transition-all border border-transparent hover:border-gold/20 group"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                  <b.icon className="w-6 h-6 text-gold group-hover:text-soft-black transition-colors" />
                </div>
                <div>
                  <h4 className="font-bold mb-2 text-soft-black">{b.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{b.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ======================================================
          PASTORAL TEAM
      ====================================================== */}
      <div className="bg-soft-black text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-burgundy to-gold" />
        <div className="absolute inset-0 cross-pattern opacity-15" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-gold font-bold uppercase tracking-widest text-sm mb-4">Les Bergers</p>
            <h2 className="font-serif text-4xl font-bold">L'Équipe Pastorale</h2>
            <p className="text-white/50 max-w-2xl mx-auto mt-4">
              Dieu a établi des bergers pour paître Son troupeau avec amour, intégrité et sagesse.
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-16 items-center justify-center">
            {[
              {
                name: 'Marc B.',
                role: 'Pasteur Principal & Fondateur',
                bio: 'Appelé au ministère en 1998, le pasteur Marc est reconnu pour son enseignement profond, biblique et pratique. Sa passion pour les âmes perdues a été le moteur de la fondation de cette église.',
                img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
                featured: true,
              },
              {
                name: 'Sarah M.',
                role: 'Pasteur Associé',
                bio: 'En charge de la pastorale des femmes et du suivi personnel. Elle porte un fort ministère de guérison intérieure, de restauration et de foi.',
                img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
                featured: false,
              },
            ].map((pastor, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center group max-w-xs"
              >
                <div className={`w-56 h-56 rounded-full overflow-hidden mx-auto mb-6 border-4 transition-all duration-500 ${pastor.featured ? 'border-gold/40 group-hover:border-gold animate-divine-glow' : 'border-white/10 group-hover:border-gold shadow-xl'}`}>
                  <img src={pastor.img} alt={pastor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h4 className="font-bold text-3xl font-serif mb-2">{pastor.name}</h4>
                <p className={`font-bold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-4 ${pastor.featured ? 'text-gold bg-gold/10' : 'text-gray-400 bg-white/5 border border-white/10'}`}>
                  {pastor.role}
                </p>
                <p className="text-white/55 text-sm leading-relaxed">{pastor.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ======================================================
          JOIN CTA
      ====================================================== */}
      <div className="py-24 bg-[#f5f2ed] text-center border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="w-20 h-20 rounded-full bg-burgundy flex items-center justify-center mx-auto mb-8 shadow-xl">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h2 className="font-serif text-4xl font-bold mb-6">Rejoignez la Famille</h2>
            <p className="text-gray-500 font-light text-xl mb-10 leading-relaxed">
              Vous avez été créé pour appartenir à une communauté. Venez découvrir la chaleur de notre famille ce dimanche à 10h00.
            </p>
            <Link
              to="/join"
              className="bg-soft-black hover:bg-gold hover:text-soft-black text-white px-10 py-5 rounded-full font-bold uppercase tracking-wider transition-all inline-flex items-center gap-2 shadow-lg"
            >
              Voir comment venir <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>

    </div>
  );
}
