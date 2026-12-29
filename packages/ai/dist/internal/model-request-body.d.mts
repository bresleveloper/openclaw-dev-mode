export declare function markModelPayloadObserver<T extends object>(observer: T, wrapped?: object, isObserver?: () => boolean): T;
export declare function hasMutableModelPayloadHook(hook: object | undefined): boolean;
export type EncodedModelRequestBody = {
  body: Uint8Array<ArrayBuffer>;
  stream: boolean;
  serializedFields?: Readonly<Record<string, unknown>>;
};
declare class ModelRequestJson {
  readonly json: string;
  constructor(json: string);
  members(): Generator<[string, ModelRequestJson]>;
  private valueEnd;
}
export declare function readSerializedModelRequestProperty(json: string, property: string): unknown;
type FinalizeModelRequestPayload = (payload: unknown) => unknown;
type ModelRequestBodyState = {
  enabled?: boolean;
  hasFinalPolicy?: boolean;
  reportsBytes?: boolean;
  encode?: (payload: unknown, finalizePayload?: FinalizeModelRequestPayload) => Promise<EncodedModelRequestBody>;
  onReplayOverride?: (fields: Readonly<Record<string, unknown>>) => void;
  onBytes?: (bytes: number) => void;
};
export declare function modelRequestBodyState(options: object, inheritFrom?: object): ModelRequestBodyState;
export declare function withModelRequestBodyBytes(options: object | undefined, fetch: typeof globalThis.fetch): typeof globalThis.fetch;
export declare function serializeModelRequestBody(payload: unknown, onSerializedPayload?: (payload: unknown) => void): EncodedModelRequestBody & {
  json: ModelRequestJson | undefined;
};
export declare function markEncodedModelRequestBody(body: Blob | Uint8Array, stream: boolean): void;
export declare function encodedModelRequestBodyStream(body: unknown): boolean | undefined;
export declare function prepareFinalModelRequestJson(options: object | undefined, finalizePayload?: FinalizeModelRequestPayload): ((wireJson: string) => Promise<Uint8Array<ArrayBuffer>>) | undefined;
export declare function prepareModelRequestBody(options: object | undefined, finalizePayload?: FinalizeModelRequestPayload, selectedProperty?: string): (payload: unknown) => Promise<{
  body: Uint8Array<ArrayBuffer>;
  headers: {
    "content-type": string;
  };
  serializedValue?: unknown;
}>;
export {};