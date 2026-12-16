import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[60] bg-afrik-black text-white px-4 py-3 rounded-xl shadow-2xl border border-afrik-green/40 flex items-center gap-2.5 animate-fade-in">
      <CheckCircle2 className="w-5 h-5 text-afrik-green shrink-0" />
      <span className="text-sm font-medium">{toast}</span>
    </div>
  );
}
