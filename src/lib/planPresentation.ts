import { CRIDERGPT_MODELS } from '@/config/criderGPTModels';

// Marketing labels follow the configured model registry, not legacy provider names.
export function currentPlanFeatures(planName: string, features: string[]): string[] {
  const tiers = ['free', 'plus', 'pro'];
  const tier = planName === 'plu' ? 'plus' : planName === 'lifetime' ? 'pro' : planName;
  const available = CRIDERGPT_MODELS.filter(model =>
    tiers.indexOf(model.requiredPlan) <= tiers.indexOf(tier)
  );
  const names = available.map(model => model.name);
  const modelLabel = names.length ? `${names.join(', ')} models` : 'CriderGPT models';

  return features.map(feature => /^GPT-(3\.5|4o)\b/i.test(feature) ? modelLabel : feature);
}