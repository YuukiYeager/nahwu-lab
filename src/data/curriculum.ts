import { LEVEL_1_MODULES } from './level1Modules';
import { LEVEL_2_MODULES } from './level2Modules';
import { LEVEL_3_MODULES } from './level3Modules';
import type { LevelId, NahwuModule } from '../types/nahwu';

export const ALL_MODULES: NahwuModule[] = [
  ...LEVEL_1_MODULES,
  ...LEVEL_2_MODULES,
  ...LEVEL_3_MODULES,
];

export function getModulesByLevel(level: LevelId): NahwuModule[] {
  return ALL_MODULES.filter((m) => m.level === level).sort((a, b) => a.order - b.order);
}

export function getModuleById(id: string): NahwuModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}
