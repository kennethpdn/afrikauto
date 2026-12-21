import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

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

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-afrik-green">
            Questions fréquentes
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-afrik-black mt-1">
            Vos questions, <span className="text-afrik-green">nos réponses</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="border border-afrik-border rounded-2xl bg-afrik-surface/60 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-sm sm:text-base text-afrik-black hover:bg-afrik-surface transition"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-afrik-green shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-afrik-muted leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
