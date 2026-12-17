import type { LevelId, ModuleDeepStudy } from '../types/nahwu';

const cache: Partial<Record<LevelId, Record<string, ModuleDeepStudy>>> = {};

export async function loadDeepStudy(
  level: LevelId,
  moduleId: string
): Promise<ModuleDeepStudy | null> {
  if (!cache[level]) {
    if (level === 1) {
      const mod = await import('./deepLevel1');
      cache[1] = mod.DEEP_LEVEL_1;
    } else if (level === 2) {
      const mod = await import('./deepLevel2');
      cache[2] = mod.DEEP_LEVEL_2;
    } else {
      const mod = await import('./deepLevel3');
      cache[3] = mod.DEEP_LEVEL_3;
    }
  }
  return cache[level]?.[moduleId] ?? null;
}
