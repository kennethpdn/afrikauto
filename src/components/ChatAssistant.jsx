import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  RotateCcw,
  ExternalLink
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getAIRecommendation } from '../services/aiAssistant';
import { formatFCFA, buildAssistantWhatsAppUrl } from '../utils/format';
import VehicleImage from './VehicleImage';

const QUICK_CHOICES = [
  {
    label: 'Trouver une voiture à acheter',
    prompt: 'Je veux acheter un véhicule disponible à Cotonou'
  },
  {
    label: 'Louer un véhicule',
    prompt: 'Je souhaite louer un véhicule à la journée'
  },
  {
    label: "J'ai un budget précis",
    prompt: 'Quels véhicules proposez-vous à moins de 15M ?'
  }
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: 'Bonjour ! Je suis le Conseiller AFRIK AUTO. Choisissez une option rapide ou décrivez le véhicule recherché (ex. « SUV automatique moins de 15M »).',
  recommendations: []
};

export default function ChatAssistant() {
  const { vehicles, whatsappNumber, showToast } = useStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [lastNeedSummary, setLastNeedSummary] = useState('');

  const scrollRef = useRef(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isThinking]);

  const sendMessage = async (rawText) => {
    const trimmed = String(rawText || '').trim();
    if (!trimmed || isThinking) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLastNeedSummary(trimmed);
    setIsThinking(true);

    try {
      const result = await getAIRecommendation(trimmed, nextHistory, vehicles);
      const botMsg = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: result.reply,
        recommendations: result.recommendations || []
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          role: 'assistant',
          text: "Désolé, une erreur est survenue. Vous pouvez échanger directement avec un conseiller sur WhatsApp.",
          recommendations: []
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleOpenWhatsApp = (proposedVehicles = []) => {
    const url = buildAssistantWhatsAppUrl(
      whatsappNumber,
      lastNeedSummary,
      proposedVehicles
    );
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Validation ouverte sur WhatsApp');
  };

  const latestRecommendations =
    [...messages]
      .reverse()
      .find((m) => m.recommendations && m.recommendations.length > 0)
      ?.recommendations || [];

  return (
    /* z-40 pour rester sous VehicleModal (z-50) et ne jamais masquer le bouton sticky mobile */
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Conseiller Afrik Auto"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-96 max-h-[75vh] bg-white rounded-2xl shadow-2xl border border-afrik-border overflow-hidden flex flex-col animate-fade-in"
        >
          {/* En-tête */}
          <div className="bg-afrik-black text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-afrik-green flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-sm leading-tight">
                  Conseiller Afrik Auto
                </h3>
                <div className="flex items-center gap-1.5 text-[11px] text-gray-300 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-afrik-green animate-pulse" />
                  <span>En ligne</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                title="Nouvelle discussion"
                onClick={() => {
                  setMessages([INITIAL_MESSAGE]);
                  setLastNeedSummary('');
                }}
                className="p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Fermer l'assistant"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Zone de messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-afrik-surface/70"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-afrik-black text-white rounded-br-sm'
                      : 'bg-white border border-afrik-border text-afrik-black rounded-bl-sm shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Mini-cartes de véhicules recommandés */}
                {msg.recommendations && msg.recommendations.length > 0 && (
                  <div className="w-full mt-2 space-y-2">
                    {msg.recommendations.map((v) => (
                      <div
                        key={v.id}
                        className="bg-white border border-afrik-border rounded-xl p-2.5 shadow-sm hover:border-afrik-green/50 transition"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            navigate(`/?car=${encodeURIComponent(v.id)}`);
                          }}
                          className="w-full text-left flex items-center gap-2.5 group"
                        >
                          <div className="w-16 h-12 rounded-lg overflow-hidden bg-afrik-surface shrink-0">
                            <VehicleImage
                              src={v.image}
                              alt={v.title}
                              compact
                              iconSize="w-5 h-5"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-display font-bold text-xs text-afrik-black group-hover:text-afrik-green transition truncate">
                              {v.title}
                            </div>
                            <div className="text-[11px] text-afrik-muted">
                              {v.refCode} • {v.transmission} • {v.fuel}
                            </div>
                            <div className="font-display font-extrabold text-xs text-afrik-green tabular-nums mt-0.5">
                              {formatFCFA(v.price)}
                            </div>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenWhatsApp([v])}
                          className="mt-2 w-full py-1.5 px-3 rounded-lg bg-afrik-green/10 hover:bg-afrik-green text-afrik-green-hover hover:text-white text-[11px] font-bold transition flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Valider ce choix sur WhatsApp</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Choix rapides au démarrage */}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_CHOICES.map((choice) => (
                  <button
                    key={choice.label}
                    type="button"
                    onClick={() => sendMessage(choice.prompt)}
                    className="px-3 py-1.5 rounded-full bg-white border border-afrik-border hover:border-afrik-green text-afrik-black text-xs font-semibold transition shadow-sm"
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
            )}

            {isThinking && (
              <div className="inline-flex items-center gap-1.5 bg-white border border-afrik-border rounded-2xl px-3.5 py-2 text-xs text-afrik-muted">
                <span>Analyse du catalogue...</span>
              </div>
            )}
          </div>

          {/* Bouton global WhatsApp en fin de conversation */}
          {messages.length > 1 && (
            <div className="px-3 pt-2.5 pb-1 bg-white border-t border-afrik-border shrink-0">
              <button
                type="button"
                onClick={() => handleOpenWhatsApp(latestRecommendations)}
                className="w-full py-2 px-3 rounded-xl bg-afrik-green hover:bg-afrik-green-hover text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Valider ce choix sur WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </button>
            </div>
          )}

          {/* Champ de saisie libre */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-white border-t border-afrik-border flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ex: SUV automatique moins de 15M"
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
            />
            <button
              type="submit"
              aria-label="Envoyer"
              disabled={!input.trim() || isThinking}
              className="w-10 h-10 rounded-xl bg-afrik-black hover:bg-neutral-800 disabled:opacity-40 text-white flex items-center justify-center transition shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Bulle ronde flottante #1FB914 */}
      <button
        type="button"
        aria-label={isOpen ? 'Fermer le conseiller IA' : 'Ouvrir le conseiller IA'}
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-14 h-14 rounded-full bg-afrik-green hover:bg-afrik-green-hover text-white shadow-2xl shadow-afrik-green/35 flex items-center justify-center transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-afrik-green/30"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}
      </button>
    </div>
  );
}
