import { motion } from 'motion/react';
import { HeartHandshake, CreditCard, Landmark, Smartphone, Target, TrendingUp, HandHeart, BookOpen, CheckCircle, Quote } from 'lucide-react';

const impacts = [
  { value: '1 200+', label: 'Repas distribués / an',      desc: 'Aux familles dans le besoin de notre quartier'           },
  { value: '45',     label: 'Familles soutenues',          desc: 'Aides financières et paniers alimentaires'               },
  { value: '3',      label: 'Projets d\'expansion',        desc: 'Rénovation et plantation d\'une nouvelle antenne'        },
  { value: '100%',   label: 'Transparence financière',     desc: 'Bilan annuel disponible pour tous les membres'           },
];

const projects = [
  { title: 'Rénovation de la Salle d\'Accueil',   goal: '15 000 €', raised: 68, desc: 'Agrandir et moderniser l\'espace pour accueillir plus de familles dans la dignité.' },
  { title: 'Plantation d\'une Église Fille',       goal: '25 000 €', raised: 42, desc: 'Ouvrir une nouvelle assemblée dans un quartier non atteint de la ville.' },
  { title: 'Équipement Audiovisuel',               goal: '8 000 €',  raised: 90, desc: 'Améliorer la qualité de la retransmission en ligne du culte pour les personnes à mobilité réduite.' },
];

export function Give() {
  return (
    <div className="bg-white min-h-screen">

      {/* ======================================================
          HERO
      ====================================================== */}
      <div className="relative bg-soft-black text-white py-36 px-4 overflow-hidden">
        <div className="absolute inset-0 cross-pattern opacity-25" />
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000"
          alt="Don"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px]" />

        <div className="max-w-4xl mx-auto text-center relative z-10 mt-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <div className="w-24 h-24 bg-burgundy/80 rounded-full flex items-center justify-center mx-auto mb-8 text-gold shadow-[0_0_40px_rgba(123,29,29,0.4)] border-4 border-burgundy/40 animate-divine-glow">
              <HeartHandshake className="w-12 h-12" />
            </div>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8 text-white leading-tight">
              Soutenir <span className="text-gold italic">l'Œuvre</span>
            </h1>
            <blockquote className="text-xl md:text-2xl text-gold font-light italic leading-relaxed max-w-2xl mx-auto">
              "Que chacun donne comme il l'a résolu en son cœur, sans tristesse ni contrainte; car Dieu aime celui qui donne avec joie."
            </blockquote>
            <p className="font-bold text-sm uppercase tracking-widest mt-4 text-white/40">— 2 Corinthiens 9:7</p>
          </motion.div>
        </div>
      </div>

      {/* ======================================================
          TEACHING ON GIVING
      ====================================================== */}
      <div className="py-24 bg-[#f5f2ed] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 space-y-7"
            >
              <p className="text-gold font-bold uppercase tracking-widest text-sm">Comprendre le Don</p>
              <h2 className="font-serif text-4xl font-bold leading-tight">
                Donner n'est pas une <span className="text-burgundy italic">obligation</span> — c'est une <span className="text-burgundy italic">grâce</span>.
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Dans les Écritures, la dîme et l'offrande ne sont pas un impôt religieux. Ils sont l'expression concrète de notre confiance envers Dieu — une déclaration de foi que l'Éternel est notre source et notre pourvoyeur.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Malachie 3:10 dit : <span className="italic font-medium text-soft-black">"Apportez à la maison du trésor toutes les dîmes... éprouvez-moi en cela, dit l'Éternel... si je n'ouvre pas pour vous les écluses des cieux et ne répands pas sur vous la bénédiction en surabondance."</span>
              </p>
              <div className="space-y-4">
                {[
                  'La dîme (10% de vos revenus) soutient le fonctionnement de l\'église',
                  'L\'offrande va au-delà — exprimant la générosité du cœur',
                  'Vos dons ont un impact direct et mesurable sur des vies',
                  'Tout don donne droit à un reçu fiscal déductible',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <p className="text-gray-700 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="bg-soft-black text-white rounded-3xl p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl -mr-10 -mt-10" />
                <BookOpen className="w-10 h-10 text-gold mb-6 relative z-10" />
                <Quote className="w-8 h-8 text-gold/20 mb-4" />
                <p className="font-serif text-2xl font-light italic leading-relaxed text-white/85 mb-6 relative z-10">
                  "Donnez, et il vous sera donné; on versera dans votre sein une bonne mesure, serrée, secouée et débordante. Car on vous mesurera avec la mesure dont vous vous serez servis."
                </p>
                <p className="text-gold font-bold uppercase tracking-widest text-sm relative z-10">— Luc 6:38</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ======================================================
          IMPACT COUNTERS
      ====================================================== */}
      <div className="py-20 bg-soft-black relative overflow-hidden">
        <div className="absolute inset-0 cross-pattern opacity-25" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-gold font-bold uppercase tracking-widest text-sm mb-3">Vos Dons en Action</p>
            <h2 className="font-serif text-4xl font-bold text-white">L'Impact de votre Générosité</h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {impacts.map((imp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="shimmer-text font-serif text-5xl font-bold mb-2">{imp.value}</div>
                <p className="text-white font-bold text-sm mb-1">{imp.label}</p>
                <p className="text-white/40 text-xs">{imp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ======================================================
          FORM + IMPACT
      ====================================================== */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Online Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-[#f5f2ed] border border-gray-200 p-8 md:p-12 rounded-[2.5rem] shadow-xl">
                <h2 className="font-serif text-3xl font-bold mb-2">Don en Ligne Sécurisé</h2>
                <p className="text-gray-500 mb-8 pb-6 border-b border-gray-300 text-sm">Simple, rapide et 100% sécurisé via Stripe.</p>

                <div className="space-y-8">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-3">1. À quoi voulez-vous contribuer ?</label>
                    <div className="grid grid-cols-3 gap-3">
                      <button className="bg-soft-black text-white py-3 rounded-xl font-bold text-sm shadow-md active:scale-95 transition-transform">Dîme</button>
                      <button className="bg-white text-gray-600 border border-gray-300 py-3 rounded-xl font-bold text-sm hover:border-gold hover:text-soft-black transition-all">Offrande</button>
                      <button className="bg-white text-gray-600 border border-gray-300 py-3 rounded-xl font-bold text-sm hover:border-gold hover:text-soft-black transition-all">Projets</button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-3">2. Sélectionnez un montant</label>
                    <div className="grid grid-cols-4 gap-3 mb-3">
                      {['20€', '50€', '100€', '200€'].map(amt => (
                        <button key={amt} className="bg-white text-gray-600 border border-gray-300 py-3 rounded-xl font-bold text-sm hover:border-gold hover:text-soft-black hover:bg-gold/10 transition-all">{amt}</button>
                      ))}
                    </div>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">€</span>
                      <input type="number" className="w-full bg-white border border-gray-300 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-gold text-lg transition-shadow" placeholder="Montant libre" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-3">3. Fréquence</label>
                    <div className="flex bg-gray-200 rounded-xl p-1">
                      <button className="flex-1 bg-white shadow-sm py-2 rounded-lg text-sm font-bold text-soft-black">Don unique</button>
                      <button className="flex-1 text-gray-500 hover:text-soft-black py-2 rounded-lg text-sm font-bold transition-colors">Mensuel</button>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gold hover:bg-yellow-400 text-soft-black font-bold uppercase tracking-wider py-5 rounded-2xl transition-all shadow-[0_10px_20px_rgba(201,168,76,0.3)] hover:shadow-[0_15px_30px_rgba(201,168,76,0.4)] flex items-center justify-center gap-3"
                  >
                    <CreditCard className="w-6 h-6" /> Continuer vers le Paiement
                  </motion.button>

                  <p className="text-center text-[10px] uppercase font-bold text-gray-400 tracking-wider border-t border-gray-300 pt-4">
                    Un reçu fiscal vous sera envoyé par email automatiquement.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Impact & Other Ways */}
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-serif text-3xl font-bold mb-6">L'Impact de vos Dons</h2>
                <div className="space-y-6">
                  {[
                    { icon: Target,     title: 'Financement des Ministères', desc: 'Soutient l\'école du dimanche, la louange, l\'équipement technique pour la retransmission des cultes.' },
                    { icon: HandHeart,  title: 'Actions Sociales',           desc: 'Distribution de paniers repas aux démunis et soutien aux familles en difficulté financière de notre ville.' },
                    { icon: TrendingUp, title: 'Projets d\'Expansion',       desc: 'Rénovation de nos salles d\'accueil et lancement de nouvelles églises partenaires dans la région.' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center shrink-0">
                        <item.icon className="w-6 h-6 text-burgundy" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Other methods */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border-t border-gray-100 pt-10"
              >
                <h2 className="font-serif text-2xl font-bold mb-6">Autres Moyens de Donner</h2>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-5 hover:border-gold transition-colors mb-4">
                  <div className="bg-gray-100 p-3 rounded-full text-soft-black shrink-0"><Landmark className="w-5 h-5" /></div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">Virement Bancaire</h3>
                    <div className="bg-[#f5f2ed] p-4 rounded-xl text-sm font-mono text-gray-700 mt-3 border border-gray-200">
                      <p className="mb-2"><span className="font-bold text-soft-black uppercase tracking-wider text-[10px]">Titulaire</span><br />Chapelle E.M.E</p>
                      <p><span className="font-bold text-soft-black uppercase tracking-wider text-[10px]">IBAN</span><br />FR76 1234 5678 9012 3456 7890 123</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5 hover:border-gold transition-colors cursor-pointer group">
                  <div className="bg-gray-100 p-3 rounded-full text-soft-black group-hover:bg-gold group-hover:text-white transition-colors shrink-0"><Smartphone className="w-5 h-5" /></div>
                  <div>
                    <h3 className="font-bold mb-1">Mobile Money (Afrique)</h3>
                    <p className="text-gray-500 text-sm">Orange Money, MTN, Moov — Cliquez pour les numéros</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          CURRENT PROJECTS
      ====================================================== */}
      <div className="py-24 bg-[#f5f2ed] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-gold font-bold uppercase tracking-widest text-sm mb-4">En ce Moment</p>
            <h2 className="font-serif text-4xl font-bold">Projets en Cours</h2>
            <p className="text-gray-400 max-w-xl mx-auto mt-4">Voici vers quoi vont spécifiquement vos contributions actuelles. Ensemble, nous pouvons y arriver.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((proj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:border-gold/20 group"
              >
                <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-burgundy transition-colors">{proj.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{proj.desc}</p>
                <div className="mb-3 flex justify-between items-center text-sm">
                  <span className="font-bold text-soft-black">Objectif : {proj.goal}</span>
                  <span className="font-bold text-gold">{proj.raised}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${proj.raised}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-gold to-yellow-400 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
