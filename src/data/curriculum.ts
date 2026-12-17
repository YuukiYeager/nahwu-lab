import { LEVEL_1_MODULES } from './level1Modules';
import { LEVEL_1_EXTRA_MODULES } from './level1Extra';
import { LEVEL_2_MODULES } from './level2Modules';
import { LEVEL_2_EXTRA_A } from './level2ExtraA';
import { LEVEL_2_EXTRA_B } from './level2ExtraB';
import { LEVEL_3_MODULES } from './level3Modules';
import { LEVEL_3_EXTRA_A } from './level3ExtraA';
import { LEVEL_3_EXTRA_B } from './level3ExtraB';
import type { LevelId, NahwuModule } from '../types/nahwu';

export const ALL_MODULES: NahwuModule[] = [
  ...LEVEL_1_MODULES,
  ...LEVEL_1_EXTRA_MODULES,
  ...LEVEL_2_MODULES,
  ...LEVEL_2_EXTRA_A,
  ...LEVEL_2_EXTRA_B,
  ...LEVEL_3_MODULES,
  ...LEVEL_3_EXTRA_A,
  ...LEVEL_3_EXTRA_B,
];

export function getModulesByLevel(level: LevelId): NahwuModule[] {
  return ALL_MODULES.filter((m) => m.level === level).sort((a, b) => a.order - b.order);
}

export function getModuleById(id: string): NahwuModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}
