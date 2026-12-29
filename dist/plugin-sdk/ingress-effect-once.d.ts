export declare function createIngressEffectOnce(params: {
  pluginId: string;
  namespacePrefix: string;
  ttlMs: number;
  stateMaxEntries: number;
  memoryMaxSize?: number;
  onDiskError?: (error: unknown) => void;
}): {
  runOnce: <T>(params: {
    eventId: string;
    effect: string;
    run: () => Promise<T>;
  }) => Promise<{
    kind: "executed";
    value: T;
  } | {
    kind: "replayed";
  }>;
};