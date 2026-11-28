const STRATEGY_LABELS: Record<string, string> = {
  RANDOM: 'Aléatoire',
  SMART: 'Intelligent (évite les répétitions d’artiste)',
  GENRE_BALANCED: 'Équilibré par genre',
};

export function strategyLabel(name: string): string {
  return STRATEGY_LABELS[name] ?? name;
}