import {
  setActivation,
  init,
  extractFeature,
  similarity,
} from 'face-recognition-sdk';

// Keep the license key out of source control.
const LICENSE_KEY = 'YOUR_LICENSE_KEY';
const MATCH_THRESHOLD = 0.8;

export async function activateEngine(): Promise<string> {
  const activation = await setActivation(LICENSE_KEY);
  if (activation !== 0) return `Activation failed (code ${activation}).`;
  const initCode = await init();
  return initCode === 0 ? 'Ready' : `Init failed (code ${initCode}).`;
}

export async function verifyAgainstReference(
  probeUri: string,
  referenceUri: string
): Promise<string> {
  const [probe, reference] = await Promise.all([
    extractFeature(probeUri),
    extractFeature(referenceUri),
  ]);
  const score = await similarity(probe, reference);
  return score >= MATCH_THRESHOLD
    ? `Match (${score.toFixed(2)})`
    : `No match (${score.toFixed(2)})`;
}
