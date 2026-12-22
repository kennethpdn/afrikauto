import { formatFCFA } from '../utils/format';

const CATEGORY_KEYWORDS = {
  suv: ['rav4', 'tucson', 'sportage', 'cr-v', 'rogue', 'prado'],
  '4x4': ['rav4', 'tucson', 'hilux', 'prado', 'sportage', 'cr-v', 'rogue'],
  berline: ['corolla', 'c300', 'camry'],
  'pick-up': ['hilux'],
  pickup: ['hilux'],
  utilitaire: ['hilux']
};

/**
 * Extrait un budget max en FCFA depuis un message libre
 * (ex: "15M", "15 millions", "8.5M", "12 000 000").
 */
function extractMaxBudget(text) {
  const millionMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:m\b|millions?)/i);
  if (millionMatch) {
    const val = parseFloat(millionMatch[1].replace(',', '.'));
    if (!Number.isNaN(val) && val > 0) {
      return Math.round(val * 1_000_000);
    }
  }

  const rawNumberMatch = text.match(/\b(\d{1,3}(?:[\s.]?\d{3}){2,})\b/);
  if (rawNumberMatch) {
    const digits = rawNumberMatch[1].replace(/[\s.]/g, '');
    const val = parseInt(digits, 10);
    if (!Number.isNaN(val) && val >= 500_000) {
      return val;
    }
  }

  return null;
}

/**
 * Extrait les critères structurés depuis la demande utilisateur.
 */
function extractCriteria(message, history = []) {
  const combined = `${history
    .filter((m) => m.role === 'user')
    .map((m) => m.text)
    .join(' ')} ${message}`.toLowerCase();
  const current = message.toLowerCase();

  let intent = 'buy';
  if (/(louer|location|journée|jour|chauffeur|trajet)/i.test(current)) {
    intent = 'rent';
  } else if (/(acheter|achat|vente)/i.test(current)) {
    intent = 'buy';
  } else if (/(louer|location|journée|chauffeur)/i.test(combined)) {
    intent = 'rent';
  }

  const maxBudget = extractMaxBudget(current) ?? extractMaxBudget(combined);

  let transmission = null;
  if (/\b(automatique|auto)\b/i.test(current)) transmission = 'Automatique';
  else if (/\bmanuelle?\b/i.test(current)) transmission = 'Manuelle';

  let fuel = null;
  if (/\bessence\b/i.test(current)) fuel = 'Essence';
  else if (/\bdiesel\b/i.test(current)) fuel = 'Diesel';
  else if (/\bhybride\b/i.test(current)) fuel = 'Hybride';

  const brands = ['toyota', 'hyundai', 'mercedes', 'kia', 'honda', 'nissan'];
  const matchedBrand = brands.find((b) => current.includes(b)) || null;

  const matchedModels = new Set();
  Object.entries(CATEGORY_KEYWORDS).forEach(([cat, models]) => {
    if (current.includes(cat)) {
      models.forEach((m) => matchedModels.add(m));
    }
  });

  const allModelTokens = [
    'rav4',
    'corolla',
    'tucson',
    'c300',
    'hilux',
    'sportage',
    'prado',
    'cr-v',
    'camry',
    'rogue'
  ];
  allModelTokens.forEach((token) => {
    if (current.includes(token)) matchedModels.add(token);
  });

  return {
    intent,
    maxBudget,
    transmission,
    fuel,
    matchedBrand,
    matchedModels: Array.from(matchedModels)
  };
}

/**
 * Recommande jusqu'à 3 véhicules du catalogue réel selon le message et l'historique.
 *
 * Architecture prête pour LLM :
 * Pour brancher un vrai modèle IA en production, remplacez le corps de cette fonction
 * par un appel `fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message, history, vehicles }) })`
 * (Vercel Serverless Function) ou vers un webhook n8n retournant `{ reply, vehicleIds }`.
 */
export async function getAIRecommendation(message, history = [], vehicles = []) {
  const criteria = extractCriteria(message, history);

  const pool = vehicles.filter((v) => {
    if (criteria.intent === 'rent') {
      return Boolean(v.is_for_rent) && v.status !== 'Vendu';
    }
    return v.status !== 'Vendu';
  });

  const scored = pool
    .map((v) => {
      let score = 0;
      const haystack = `${v.title} ${v.brand} ${v.model}`.toLowerCase();

      if (criteria.maxBudget !== null) {
        if (v.price <= criteria.maxBudget) score += 4;
        else return { vehicle: v, score: -1 };
      }
      if (criteria.transmission) {
        if (v.transmission === criteria.transmission) score += 3;
        else return { vehicle: v, score: -1 };
      }
      if (criteria.fuel) {
        if (v.fuel === criteria.fuel) score += 3;
        else return { vehicle: v, score: -1 };
      }
      if (criteria.matchedBrand) {
        if (v.brand.toLowerCase().includes(criteria.matchedBrand)) score += 4;
        else return { vehicle: v, score: -1 };
      }
      if (criteria.matchedModels.length > 0) {
        const hasModel = criteria.matchedModels.some((m) => haystack.includes(m));
        if (hasModel) score += 5;
        else return { vehicle: v, score: -1 };
      }

      if (v.status === 'Disponible') score += 2;
      return { vehicle: v, score };
    })
    .filter((entry) => entry.score >= 0)
    .sort((a, b) => b.score - a.score || a.vehicle.price - b.vehicle.price);

  const recommendations = scored.slice(0, 3).map((entry) => entry.vehicle);

  if (recommendations.length > 0) {
    const parts = [];
    if (criteria.intent === 'rent') parts.push('disponibles en location');
    if (criteria.matchedBrand) parts.push(`marque ${criteria.matchedBrand.toUpperCase()}`);
    if (criteria.transmission) parts.push(`boîte ${criteria.transmission.toLowerCase()}`);
    if (criteria.fuel) parts.push(criteria.fuel.toLowerCase());
    if (criteria.maxBudget) parts.push(`≤ ${formatFCFA(criteria.maxBudget)}`);

    const summary =
      parts.length > 0
        ? `Voici ${recommendations.length} véhicule${recommendations.length > 1 ? 's' : ''} (${parts.join(', ')}) dans notre catalogue :`
        : `Voici ${recommendations.length} suggestion${recommendations.length > 1 ? 's' : ''} de notre catalogue actuel :`;

    return {
      reply: summary,
      recommendations,
      criteria
    };
  }

  // Fallback si aucun véhicule ne correspond exactement : proposer les 2 meilleurs disponibles
  const fallback = pool.slice(0, 2);
  return {
    reply:
      "Aucun véhicule ne correspond exactement à tous ces critères en stock immédiat, mais nous pouvons vous proposer ces options proches ou lancer une recherche sur mesure sur WhatsApp :",
    recommendations: fallback,
    criteria
  };
}
