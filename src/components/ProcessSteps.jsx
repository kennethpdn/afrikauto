import React from 'react';
import { Car, MessageCircle, ShieldCheck, KeyRound } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Choisissez',
    description:
      'Parcourez notre catalogue filtré par marque, budget en FCFA et disponibilité à Cotonou ou en transit.',
    icon: Car
  },
  {
    number: '02',
    title: 'Échangez sur WhatsApp',
    description:
      'Cliquez sur « Discuter sur WhatsApp » pour recevoir photos, vidéos réelles et détails techniques en direct.',
    icon: MessageCircle
  },
  {
    number: '03',
    title: 'Visite & vérification',
    description:
      'Inspectez le véhicule sur place avec votre mécanicien, vérifiez les papiers douaniers et faites un essai routier.',
    icon: ShieldCheck
  },
  {
    number: '04',
    title: 'Livraison',
    description:
      'Finalisez en toute sérénité et repartez au volant de votre véhicule ou faites-vous livrer partout au Bénin.',
    icon: KeyRound
  }
];

export default function ProcessSteps() {
  return (
    <section className="bg-afrik-surface border-y border-afrik-border py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-afrik-green">
            Simple, rapide et transparent
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-afrik-black mt-1">
            Comment <span className="text-afrik-green">ça se passe ?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white rounded-2xl p-6 border border-afrik-border shadow-sm flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-afrik-green text-white font-display font-black text-sm tabular-nums shadow-sm">
                    {step.number}
                  </span>
                  <Icon className="w-5 h-5 text-afrik-black opacity-75" />
                </div>
                <h3 className="font-display text-lg font-extrabold text-afrik-black mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-afrik-muted leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
