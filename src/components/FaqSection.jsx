import React, { useState } from 'react';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const FAQ_ITEMS = [
  {
    question: 'Quels sont les délais pour récupérer un véhicule ou recevoir une commande ?',
    answer:
      'Les véhicules affichés « Disponible » sont visibles immédiatement à Cotonou et livrables le jour même. Les véhicules « En transit » arrivent sous 7 à 15 jours, et les véhicules « Sur commande » sont livrés au Port de Cotonou sous 3 à 4 semaines avec suivi régulier.'
  },
  {
    question: 'Faut-il verser un acompte pour réserver un véhicule ?',
    answer:
      'Pour un véhicule disponible sur parc, aucun paiement n’est exigé avant votre visite. Un acompte encadré par un reçu officiel AFRIK AUTO est uniquement demandé si vous souhaitez bloquer un véhicule en transit ou lancer une importation sur commande.'
  },
  {
    question: 'Les véhicules sont-ils dédouanés et fournis avec tous les papiers ?',
    answer:
      'Oui. Tous nos véhicules vendus au Bénin sont accompagnés du dossier douanier complet et vérifiable au Port de Cotonou (quittance de douane, fiche de mise en consommation, certificat de conformité) pour une immatriculation rapide.'
  },
  {
    question: 'Puis-je visiter et faire un essai routier avec mon mécanicien ?',
    answer:
      'Bien sûr. Nous encourageons chaque client à venir inspecter le véhicule à Cotonou ou Abomey-Calavi accompagné de son propre mécanicien et à effectuer un essai routier avant toute décision.'
  }
];

function ChatQuestionIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-14 h-14 text-white mb-5"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M27 12C15.954 12 7 19.611 7 29c0 4.39 1.96 8.39 5.18 11.41-.58 2.86-2.06 5.65-4.38 7.59 3.92-.16 7.55-1.36 10.56-3.28A23.4 23.4 0 0 0 27 46c11.046 0 20-7.611 20-17S38.046 12 27 12Z"
        fill="currentColor"
      />
      <path
        d="M49.5 29.5c3.9 2.55 6.5 6.45 6.5 10.9 0 3.04-1.3 5.83-3.47 7.94.4 2.02 1.43 3.96 3.03 5.31-2.7-.12-5.2-.95-7.28-2.29a16.3 16.3 0 0 1-6.03 1.14c-6.16 0-11.42-3.4-13.5-8.17"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <text
        x="27"
        y="35.5"
        textAnchor="middle"
        fill="#0B3D08"
        fontSize="20"
        fontWeight="900"
        fontFamily="Montserrat, sans-serif"
      >
        ?
      </text>
    </svg>
  );
}

export default function FaqSection() {
  const { whatsappNumber } = useStore();
  const [openIndex, setOpenIndex] = useState(0);

  const cleanPhone = String(whatsappNumber || '').replace(/[^0-9]/g, '');
  const waHref = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Bonjour AFRIK AUTO, j’ai des questions concernant un véhicule (modèle, papiers ou visite à Cotonou).'
  )}`;

  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête centré */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-4xl font-black italic uppercase tracking-tight text-afrik-black">
            VOS QUESTIONS, NOS <span className="text-afrik-green">RÉPONSES</span>
          </h2>
          <p className="text-sm sm:text-base text-afrik-muted mt-3 leading-relaxed">
            Tout savoir sur l&apos;achat, le dédouanement et la livraison de votre véhicule au
            Bénin.
          </p>
        </div>

        {/* Grille asymétrique 2 colonnes (accordéon en premier sur mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Colonne gauche : Carte Contact WhatsApp */}
          <div className="lg:col-span-4 order-2 lg:order-1 h-full">
            <div className="rounded-2xl p-8 text-center text-white flex flex-col items-center justify-center h-full bg-gradient-to-br from-[#050505] via-[#0B3D08] to-[#1FB914] shadow-lg">
              <ChatQuestionIcon />
              <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-snug mb-3">
                Vous avez d&apos;autres questions ?
              </h3>
              <p className="text-sm text-white/85 leading-relaxed mb-7">
                Notre équipe vous répond rapidement sur WhatsApp pour vous guider sur le modèle,
                les papiers et la visite à Cotonou.
              </p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-afrik-black font-semibold rounded-full w-full py-3 px-5 hover:bg-afrik-surface transition flex items-center justify-center gap-2 shadow-md"
              >
                <MessageCircle className="w-5 h-5 text-afrik-green shrink-0" />
                <span>Discuter sur WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Colonne droite : Accordéon de questions */}
          <div className="lg:col-span-8 order-1 lg:order-2 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-xl transition-colors ${
                    isOpen
                      ? 'bg-[#1FB914]/10 border border-[#1FB914]/20 px-6 py-5'
                      : 'bg-[#F5F6F7] px-6 py-4'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full text-left flex items-center justify-between gap-4 font-sans font-semibold text-sm sm:text-base text-afrik-black"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-afrik-black shrink-0" />
                    ) : (
                      <Plus className="w-5 h-5 text-afrik-black shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="pt-3 text-sm sm:text-[15px] text-afrik-muted leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
