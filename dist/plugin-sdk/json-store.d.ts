export declare function loadJsonFile<T = unknown>(filePath: string): T | undefined;
export declare const saveJsonFile: typeof import("@openclaw/fs-safe/json").writeJsonSync;
export declare function writeJsonFileAtomically(filePath: string, value: unknown): Promise<void>;