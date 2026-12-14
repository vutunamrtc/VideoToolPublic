import type { Character, Script } from '../../shared/schemas';

export interface SampleScriptPreset {
  id: string;
  title: string;
  subtitle: string;
  comboId: string;
  topicPack: string;
  storyFormula: string;
  recommendedCharacters?: readonly Character[];
  script: Script;
}

export const SAMPLE_SCRIPTS_V32: readonly SampleScriptPreset[] = [];
