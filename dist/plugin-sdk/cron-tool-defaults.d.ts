type CronToolDefaultsMode = "exact";
export declare function resolveCronToolDefaults(params: {
  toolsAllow: readonly string[] | null | undefined;
  defaultTools?: readonly string[];
  mode?: CronToolDefaultsMode;
}): readonly string[] | null | undefined;
export type { CronToolDefaultsMode };