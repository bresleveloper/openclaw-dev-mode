import { h as VideoContent } from "./provider-types-CctjoUDE.mjs";
declare const GOOGLE_VIDEO_SLOT_OMISSION = "(video omitted: native video slot unavailable)";
type GoogleVideoSlots = Map<Record<string, unknown>, VideoContent>;
declare function createGoogleVideoPlaceholder<T extends {
  text: string;
}>(video: VideoContent, slots: GoogleVideoSlots | undefined, placeholder: T): T;
declare function materializeGoogleVideoSlots(payload: unknown, slots: GoogleVideoSlots, materialize: (slot: Record<string, unknown>, video: VideoContent) => void, omitInjected: (part: Record<string, unknown>) => void): void;
export { materializeGoogleVideoSlots as i, GoogleVideoSlots as n, createGoogleVideoPlaceholder as r, GOOGLE_VIDEO_SLOT_OMISSION as t };