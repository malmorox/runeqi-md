import type { DeepPartial } from '@/types/utility';

export function deepMerge<T extends object>(base: T, override: DeepPartial<T>): T {
    const result = { ...base };
    for (const key in override) {
        const val = override[key];
        if (val && typeof val === "object" && !Array.isArray(val)) {
            result[key] = deepMerge(base[key] as object, val as DeepPartial<object>) as T[typeof key];
        } else if (val !== undefined) {
            result[key] = val as T[typeof key];
        }
    }
    return result;
}
