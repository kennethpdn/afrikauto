import React, { useState } from 'react';
import { Check, MapPin, KeyRound } from 'lucide-react';

const STEPS = [
  {
    badge: 'Étape 1',
    title: 'Choisissez',
    description:
      'Parcourez notre catalogue filtré par marque, budget en FCFA et disponibilité à Cotonou ou en transit.'
  },
  {
    badge: 'Étape 2',
    title: 'Échangez sur WhatsApp',
    description:
      'Cliquez sur « Discuter sur WhatsApp » pour recevoir photos, vidéos réelles et détails techniques en direct.'
  },
  {
    badge: 'Étape 3',
    title: 'Visite & vérification',
    description:
      'Inspectez le véhicule sur place avec votre mécanicien, vérifiez les papiers douaniers et faites un essai routier.'
  },
  {
    badge: 'Étape 4',
    title: 'Livraison',
    description:
      'Finalisez en toute sérénité et repartez au volant de votre véhicule ou faites-vous livrer partout au Bénin.'
  }
];

function CatalogIllustration() {
  return (
    <div className="w-full h-full flex flex-col justify-center px-3.5 py-3 relative">
      {/* Mini barre de filtre schématique */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="h-2 w-16 rounded-full bg-gray-300/80" />
        <div className="flex items-center gap-1">
          <span className="h-2 w-6 rounded-full bg-afrik-green/30" />
          <span className="h-2 w-6 rounded-full bg-gray-300/80" />
        </div>
      </div>

      {/* 3 mini cartes véhicules en perspective légère */}
      <div className="relative grid grid-cols-3 gap-2">
        {/* Cadre de sélection mobile vert */}
        <div
          aria-hidden="true"
          className="anim-scan-bar absolute inset-y-0 left-0 w-[calc(33.333%-0.33rem)] rounded-lg border-2 border-afrik-green pointer-events-none z-10"
        />

        {[
          { cls: 'anim-card-1', label: 'SUV' },
          { cls: 'anim-card-2', label: '4x4' },
          { cls: 'anim-card-3', label: 'Berline' }
        ].map((card) => (
          <div
            key={card.label}
            className={`${card.cls} bg-white rounded-lg border border-gray-300 p-1.5 flex flex-col gap-1.5`}
          >
            <div className="h-10 rounded bg-[#F5F6F7] border border-gray-200 flex items-center justify-center">
              <svg viewBox="0 0 48 24" className="w-9 h-5 text-gray-500" fill="none">
                <path
                  d="M6 16h36M10 16l3-6h18l5 6M14 16a3 3 0 1 0 6 0M29 16a3 3 0 1 0 6 0"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-gray-300" />
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-7 rounded bg-afrik-green/70" />
                <span className="text-[8px] font-bold text-gray-400">{card.label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WhatsAppIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-between px-3.5 py-3 relative">
      {/* Mini fenêtre client */}
      <div className="w-[42%] bg-white rounded-lg border border-gray-300 p-2 flex flex-col gap-1.5 z-10">
        <div className="flex items-center gap-1.5 border-b border-gray-100 pb-1">
          <span className="w-2 h-2 rounded-full bg-afrik-black" />
          <div className="h-1.5 w-10 rounded bg-gray-300" />
        </div>
        <div className="anim-bubble-1 bg-[#F5F6F7] border border-gray-200 rounded-md px-1.5 py-1">
          <div className="h-1.5 w-full rounded bg-gray-400 mb-1" />
          <div className="h-1.5 w-2/3 rounded bg-gray-300" />
        </div>
        <div className="flex items-center justify-end gap-1 pt-0.5">
          <span className="text-[8px] font-bold text-afrik-green">#CAR</span>
          <span className="w-2.5 h-2.5 rounded-full bg-afrik-green flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-white" />
          </span>
        </div>
      </div>

      {/* Ligne pointillée animée entre les 2 fenêtres */}
      <svg
        viewBox="0 0 40 20"
        className="w-[16%] h-6 text-afrik-green shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <line
          x1="2"
          y1="10"
          x2="38"
          y2="10"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeDasharray="4 4"
          className="anim-dash-flow"
        />
      </svg>

      {/* Mini fenêtre conseiller AFRIK AUTO */}
      <div className="w-[42%] bg-white rounded-lg border border-gray-300 p-2 flex flex-col gap-1.5 z-10">
        <div className="flex items-center justify-between border-b border-gray-100 pb-1">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-afrik-green" />
            <div className="h-1.5 w-9 rounded bg-afrik-black/70" />
          </div>
          <span className="text-[7px] font-bold text-afrik-green">EN LIGNE</span>
        </div>
        <div className="anim-bubble-2 bg-afrik-green/10 border border-afrik-green/40 rounded-md px-1.5 py-1">
          <div className="h-1.5 w-full rounded bg-afrik-green/70 mb-1" />
          <div className="h-1.5 w-3/4 rounded bg-afrik-green/50" />
        </div>
        <div className="flex items-center gap-1">
          <div className="h-2 flex-1 rounded bg-gray-100 border border-gray-200" />
          <span className="w-3.5 h-2 rounded bg-afrik-green" />
        </div>
      </div>
    </div>
  );
}

function VerificationIllustration() {
  return (
    <div className="w-full h-full flex flex-col justify-center px-3.5 py-3 gap-2.5">
      {/* Mini fiche véhicule */}
      <div className="bg-white rounded-lg border border-gray-300 px-2.5 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-6 rounded bg-[#F5F6F7] border border-gray-200 flex items-center justify-center">
            <svg viewBox="0 0 36 18" className="w-7 h-4 text-afrik-black" fill="none">
              <path
                d="M4 13h28M7 13l2.5-5h14l4 5M10 13a2 2 0 1 0 4 0M22 13a2 2 0 1 0 4 0"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-16 rounded bg-afrik-black/80" />
            <div className="h-1.5 w-10 rounded bg-gray-300" />
          </div>
        </div>
        <span className="text-[9px] font-extrabold text-afrik-green uppercase">Inspecté</span>
      </div>

      {/* 3 badges de contrôle cochés successivement */}
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: 'Papiers', cls: 'anim-check-1' },
          { label: 'Moteur', cls: 'anim-check-2' },
          { label: 'Douane', cls: 'anim-check-3' }
        ].map((item) => (
          <div
            key={item.label}
            className={`${item.cls} rounded-lg border px-2 py-1.5 flex items-center justify-center gap-1 text-[10px] font-bold`}
          >
            <Check className="w-3 h-3 shrink-0 stroke-[2.75]" />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeliveryIllustration() {
  return (
    <div className="w-full h-full flex flex-col justify-between px-4 py-3.5 relative">
      {/* Repères de carte schématique */}
      <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-gray-400">
        <span>Port / Parc</span>
        <span className="text-afrik-green">Cotonou &amp; Bénin</span>
      </div>

      {/* Trajet SVG animé */}
      <div className="relative flex items-center justify-between my-1">
        <div className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center z-10 shrink-0">
          <span className="w-2 h-2 rounded-full bg-afrik-black" />
        </div>

        <svg
          viewBox="0 0 180 40"
          className="flex-1 h-10 mx-1"
          fill="none"
          aria-hidden="true"
        >
          {/* Fond gris statique */}
          <path
            d="M4 26 C 45 8, 125 34, 176 14"
            stroke="#D1D5DB"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          {/* Tracé progressif vert */}
          <path
            d="M4 26 C 45 8, 125 34, 176 14"
            stroke="#1FB914"
            strokeWidth="2.2"
            strokeDasharray="160"
            strokeLinecap="round"
            className="anim-route-draw"
          />
        </svg>

        <div className="anim-pin-arrive w-8 h-8 rounded-full bg-afrik-green text-white flex items-center justify-center z-10 shrink-0">
          <MapPin className="w-4 h-4" />
        </div>
      </div>

      {/* Barre de statut livraison */}
      <div className="bg-white rounded-lg border border-gray-200 px-2.5 py-1.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <KeyRound className="w-3.5 h-3.5 text-afrik-green" />
          <span className="text-[10px] font-bold text-afrik-black">Remise des clés</span>
        </div>
        <span className="text-[9px] font-bold text-afrik-green">Prêt</span>
      </div>
    </div>
  );
}

const ILLUSTRATIONS = [
  CatalogIllustration,
  WhatsAppIllustration,
  VerificationIllustration,
  DeliveryIllustration
];

export default function ProcessSteps() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-white border-y border-afrik-border py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-afrik-green">
            SIMPLE, RAPIDE ET TRANSPARENT
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-afrik-black mt-1">
            COMMENT <span className="text-afrik-green">ÇA SE PASSE ?</span>
          </h2>
        </div>

        <div className="border-t border-b border-afrik-border grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-afrik-border">
          {STEPS.map((step, index) => {
            const isActive = activeStep === index;
            const Illustration = ILLUSTRATIONS[index];

            return (
              <div
                key={step.badge}
                onMouseEnter={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
                className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col cursor-pointer transition-colors"
              >
                {/* Badge Étape 1 à 4 */}
                <div>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      isActive
                        ? 'bg-afrik-black text-white'
                        : 'bg-afrik-surface border border-afrik-border text-afrik-muted'
                    }`}
                  >
                    {step.badge}
                  </span>
                </div>

                {/* Ligne horizontale pointillée */}
                <div className="my-4 border-t border-dotted border-afrik-border" />

                {/* Titre + description exacte */}
                <h3 className="font-display text-lg font-extrabold text-afrik-black mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-afrik-muted leading-relaxed mb-6">
                  {step.description}
                </p>

                {/* Mini-illustration UI animée */}
                <div className="mt-auto bg-afrik-surface rounded-xl h-40 overflow-hidden border border-afrik-border/70">
                  <Illustration />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
