/**
 * Formate un montant en FCFA avec séparateurs de milliers (ex: 14 500 000 FCFA).
 */
export function formatFCFA(amount) {
  return Number(amount || 0)
    .toLocaleString('fr-FR')
    .replace(/\u202f/g, ' ') + ' FCFA';
}

/**
 * Retourne les classes Tailwind du badge selon le statut du véhicule.
 */
export function getStatusBadgeStyle(status) {
  switch (status) {
    case 'Disponible':
      return 'bg-afrik-green text-white';
    case 'Réservé':
      return 'bg-amber-500 text-white';
    case 'En transit':
      return 'bg-afrik-black text-white';
    case 'Vendu':
      return 'bg-afrik-accent text-white';
    default:
      return 'bg-gray-700 text-white';
  }
}

/**
 * Génère l'URL WhatsApp pré-remplie incluant la référence #CAR-XXX et le prix FCFA.
 */
export function buildWhatsAppUrl(phoneNumber, vehicle) {
  const cleanPhone = String(phoneNumber || '').replace(/[^0-9]/g, '');
  const message = `Bonjour AFRIK AUTO, je suis intéressé(e) par le véhicule : ${vehicle.title} (${vehicle.refCode}) affiché à ${formatFCFA(vehicle.price)}. Est-il toujours disponible ?`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Vérifie et assainit une URL d'image : autorise uniquement HTTPS ou un chemin relatif sûr (/...).
 */
export function sanitizeImageUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }

  return '';
}

/**
 * Vérifie qu'un numéro WhatsApp contient entre 8 et 15 chiffres au format international.
 */
export function isValidWhatsAppPhone(phone) {
  const digits = String(phone || '').replace(/[^0-9]/g, '');
  return digits.length >= 8 && digits.length <= 15;
}
