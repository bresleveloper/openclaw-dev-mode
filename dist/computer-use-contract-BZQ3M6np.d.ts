import { Static, Type } from "typebox";
declare const COMPUTER_USE_V2_BASE_ACTION_NAMES: readonly ["screenshot", "left_click", "right_click", "middle_click", "double_click", "triple_click", "mouse_move", "left_click_drag", "left_mouse_down", "left_mouse_up", "scroll", "type", "key", "hold_key", "wait", "list_apps", "list_windows", "get_accessibility_tree", "get_cursor_position", "get_window_state", "launch_app", "kill_app", "bring_to_front", "set_value", "zoom", "get_browser_state", "browser_prepare", "browser_navigate", "browser_click", "browser_type", "browser_dialog", "browser_set_input_files", "browser_download", "browser_pointer", "escalate_scope", "get_recording_state", "start_recording", "stop_recording", "replay_trajectory", "invoke_menu"];
declare const COMPUTER_USE_V2_ACTION_NAMES: readonly ["screenshot", "left_click", "right_click", "middle_click", "double_click", "triple_click", "mouse_move", "left_click_drag", "left_mouse_down", "left_mouse_up", "scroll", "type", "key", "hold_key", "wait", "list_apps", "list_windows", "get_accessibility_tree", "get_cursor_position", "get_window_state", "launch_app", "kill_app", "bring_to_front", "set_value", "zoom", "get_browser_state", "browser_prepare", "browser_navigate", "browser_click", "browser_type", "browser_dialog", "browser_set_input_files", "browser_download", "browser_pointer", "escalate_scope", "get_recording_state", "start_recording", "stop_recording", "replay_trajectory", "invoke_menu", "run_steps"];
type ComputerUseV2ActionName = (typeof COMPUTER_USE_V2_ACTION_NAMES)[number];
declare const ComputerActParamsSchema: Type.TUnion<[Type.TObject<{
  action: Type.TEnum<["left_click", "right_click", "middle_click", "double_click", "triple_click", "mouse_move"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly screenIndex: Type.TOptional<Type.TInteger>;
  readonly refWidth: Type.TOptional<Type.TInteger>;
  readonly windowRef: Type.TOptional<Type.TString>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly observationId: Type.TOptional<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
  readonly displayFrameId: Type.TOptional<Type.TString>;
  readonly x: Type.TOptional<Type.TNumber>;
  readonly y: Type.TOptional<Type.TNumber>;
  readonly modifiers: Type.TOptional<Type.TString>;
}>, Type.TObject<{
  action: Type.TEnum<["left_click_drag"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly screenIndex: Type.TOptional<Type.TInteger>;
  readonly refWidth: Type.TOptional<Type.TInteger>;
  readonly windowRef: Type.TOptional<Type.TString>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly observationId: Type.TOptional<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
  readonly displayFrameId: Type.TOptional<Type.TString>;
  readonly x: Type.TOptional<Type.TNumber>;
  readonly y: Type.TOptional<Type.TNumber>;
  readonly fromX: Type.TOptional<Type.TNumber>;
  readonly fromY: Type.TOptional<Type.TNumber>;
  readonly durationMs: Type.TOptional<Type.TInteger>;
}>, Type.TObject<{
  action: Type.TEnum<["left_mouse_down", "left_mouse_up"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly screenIndex: Type.TOptional<Type.TInteger>;
  readonly refWidth: Type.TOptional<Type.TInteger>;
  readonly windowRef: Type.TOptional<Type.TString>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly observationId: Type.TOptional<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
  readonly displayFrameId: Type.TOptional<Type.TString>;
  readonly x: Type.TOptional<Type.TNumber>;
  readonly y: Type.TOptional<Type.TNumber>;
  readonly modifiers: Type.TOptional<Type.TString>;
}>, Type.TObject<{
  action: Type.TEnum<["scroll"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly screenIndex: Type.TOptional<Type.TInteger>;
  readonly refWidth: Type.TOptional<Type.TInteger>;
  readonly windowRef: Type.TOptional<Type.TString>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly observationId: Type.TOptional<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
  readonly displayFrameId: Type.TOptional<Type.TString>;
  readonly x: Type.TOptional<Type.TNumber>;
  readonly y: Type.TOptional<Type.TNumber>;
  readonly modifiers: Type.TOptional<Type.TString>;
  readonly scrollDirection: Type.TOptional<Type.TEnum<["up", "down", "left", "right"]>>;
  readonly scrollAmount: Type.TOptional<Type.TInteger>;
}>, Type.TObject<{
  action: Type.TEnum<["type"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly screenIndex: Type.TOptional<Type.TInteger>;
  readonly refWidth: Type.TOptional<Type.TInteger>;
  readonly windowRef: Type.TOptional<Type.TString>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly observationId: Type.TOptional<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
  readonly text: Type.TOptional<Type.TString>;
}>, Type.TObject<{
  action: Type.TEnum<["key"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly screenIndex: Type.TOptional<Type.TInteger>;
  readonly refWidth: Type.TOptional<Type.TInteger>;
  readonly windowRef: Type.TOptional<Type.TString>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly observationId: Type.TOptional<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
  readonly keys: Type.TOptional<Type.TString>;
}>, Type.TObject<{
  action: Type.TEnum<["hold_key"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly screenIndex: Type.TOptional<Type.TInteger>;
  readonly refWidth: Type.TOptional<Type.TInteger>;
  readonly windowRef: Type.TOptional<Type.TString>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly observationId: Type.TOptional<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
  readonly keys: Type.TOptional<Type.TString>;
  readonly durationMs: Type.TOptional<Type.TInteger>;
}>, Type.TObject<{
  action: Type.TEnum<["list_apps", "list_windows", "get_cursor_position"]>;
  executionId: Type.TOptional<Type.TString>;
}>, Type.TObject<{
  action: Type.TEnum<["get_accessibility_tree"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TOptional<Type.TString>;
  readonly query: Type.TOptional<Type.TString>;
  readonly depth: Type.TOptional<Type.TInteger>;
  readonly maxElements: Type.TOptional<Type.TInteger>;
}>, Type.TObject<{
  action: Type.TEnum<["get_window_state"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TString;
  readonly includeScreenshot: Type.TOptional<Type.TBoolean>;
  readonly query: Type.TOptional<Type.TString>;
  readonly depth: Type.TOptional<Type.TInteger>;
  readonly maxElements: Type.TOptional<Type.TInteger>;
}>, Type.TObject<{
  action: Type.TEnum<["launch_app", "kill_app"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly app: Type.TString;
}>, Type.TObject<{
  action: Type.TEnum<["bring_to_front"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TString;
}>, Type.TObject<{
  action: Type.TEnum<["set_value"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TString;
  readonly elementRef: Type.TString;
  readonly observationId: Type.TString;
  readonly value: Type.TString;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
}>, Type.TObject<{
  action: Type.TEnum<["invoke_menu"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TString;
  readonly path: Type.TArray<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
}>, Type.TObject<{
  action: Type.TEnum<["zoom"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TString;
  readonly observationId: Type.TString;
  readonly x1: Type.TNumber;
  readonly y1: Type.TNumber;
  readonly x2: Type.TNumber;
  readonly y2: Type.TNumber;
}>, Type.TObject<{
  action: Type.TEnum<["get_browser_state"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TString;
}>, Type.TObject<{
  action: Type.TEnum<["get_browser_state"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly snapshotFormat: Type.TOptional<Type.TEnum<["dom_refs_v1", "semantic_v2"]>>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly observationId: Type.TOptional<Type.TString>;
  readonly query: Type.TOptional<Type.TString>;
  readonly continuation: Type.TOptional<Type.TString>;
  readonly includeScreenshot: Type.TOptional<Type.TBoolean>;
}>, Type.TObject<{
  action: Type.TEnum<["browser_prepare"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TString;
  readonly profile: Type.TOptional<Type.TEnum<["isolated_new", "isolated_named"]>>;
  readonly profileName: Type.TOptional<Type.TString>;
}>, Type.TObject<{
  action: Type.TEnum<["browser_navigate"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly url: Type.TString;
}>, Type.TObject<{
  action: Type.TEnum<["browser_click"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly observationId: Type.TString;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly x: Type.TOptional<Type.TNumber>;
  readonly y: Type.TOptional<Type.TNumber>;
  readonly inputRoute: Type.TOptional<Type.TEnum<["trusted", "dom_event"]>>;
}>, Type.TObject<{
  action: Type.TEnum<["browser_type"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly observationId: Type.TString;
  readonly elementRef: Type.TString;
  readonly text: Type.TString;
  readonly mode: Type.TOptional<Type.TEnum<["insert_text", "keystrokes"]>>;
  readonly replace: Type.TOptional<Type.TBoolean>;
}>, Type.TObject<{
  action: Type.TEnum<["browser_dialog"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly dialogAction: Type.TLiteral<"inspect">;
}>, Type.TObject<{
  action: Type.TEnum<["browser_dialog"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly dialogAction: Type.TLiteral<"accept">;
  readonly dialogRef: Type.TString;
  readonly promptText: Type.TOptional<Type.TString>;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
}>, Type.TObject<{
  action: Type.TEnum<["browser_dialog"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly dialogAction: Type.TLiteral<"dismiss">;
  readonly dialogRef: Type.TString;
  readonly deliveryMode: Type.TOptional<Type.TEnum<["background", "foreground"]>>;
}>, Type.TObject<{
  action: Type.TEnum<["browser_set_input_files"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly observationId: Type.TString;
  readonly elementRef: Type.TString;
  readonly resourceHandles: Type.TArray<Type.TString>;
}>, Type.TObject<{
  action: Type.TEnum<["browser_download"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly observationId: Type.TString;
  readonly elementRef: Type.TString;
}>, Type.TObject<{
  action: Type.TEnum<["browser_pointer"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly browserRef: Type.TString;
  readonly pageRef: Type.TString;
  readonly observationId: Type.TString;
  readonly pointerAction: Type.TEnum<["hover", "right_click", "double_click", "scroll", "drag"]>;
  readonly inputRoute: Type.TOptional<Type.TEnum<["trusted", "dom_event"]>>;
  readonly elementRef: Type.TOptional<Type.TString>;
  readonly x: Type.TOptional<Type.TNumber>;
  readonly y: Type.TOptional<Type.TNumber>;
  readonly destinationElementRef: Type.TOptional<Type.TString>;
  readonly toX: Type.TOptional<Type.TNumber>;
  readonly toY: Type.TOptional<Type.TNumber>;
  readonly deltaX: Type.TOptional<Type.TNumber>;
  readonly deltaY: Type.TOptional<Type.TNumber>;
}>, Type.TObject<{
  action: Type.TEnum<["escalate_scope"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly reason: Type.TEnum<["ax_tree_pixel_mismatch", "background_delivery_failed", "foreground_ineffective", "no_window_target", "other"]>;
}>, Type.TObject<{
  action: Type.TEnum<["get_recording_state", "stop_recording"]>;
  executionId: Type.TOptional<Type.TString>;
}>, Type.TObject<{
  action: Type.TEnum<["start_recording"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly recordVideo: Type.TOptional<Type.TBoolean>;
}>, Type.TObject<{
  action: Type.TEnum<["replay_trajectory"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly resourceHandle: Type.TString;
  readonly delayMs: Type.TOptional<Type.TInteger>;
  readonly stopOnError: Type.TOptional<Type.TBoolean>;
}>, Type.TObject<{
  action: Type.TEnum<["run_steps"]>;
  executionId: Type.TOptional<Type.TString>;
} & {
  readonly windowRef: Type.TString;
  readonly observationId: Type.TString;
  readonly steps: Type.TArray<Type.TUnion<[Type.TObject<{
    click: Type.TString;
  }>, Type.TObject<{
    type: Type.TString;
    elementRef: Type.TString;
  }>]>>;
}>]>;
declare const ComputerActResultSchema: Type.TObject<{
  ok: Type.TBoolean;
  cursorX: Type.TOptional<Type.TNumber>;
  cursorY: Type.TOptional<Type.TNumber>;
  effect: Type.TOptional<Type.TEnum<["confirmed", "unverifiable", "suspected_noop"]>>;
  observation: Type.TOptional<Type.TObject<{
    kind: Type.TEnum<["window", "screen", "browser"]>;
    base64: Type.TOptional<Type.TString>;
    format: Type.TOptional<Type.TEnum<["jpeg", "png"]>>;
    width: Type.TOptional<Type.TInteger>;
    height: Type.TOptional<Type.TInteger>;
    observationId: Type.TOptional<Type.TString>;
    elements: Type.TOptional<Type.TArray<Type.TObject<{
      elementRef: Type.TString;
      role: Type.TString;
      label: Type.TOptional<Type.TString>;
      value: Type.TOptional<Type.TString>;
      bounds: Type.TObject<{
        x: Type.TNumber;
        y: Type.TNumber;
        width: Type.TNumber;
        height: Type.TNumber;
      }>;
    }>>>;
  }>>;
  escalation: Type.TOptional<Type.TObject<{
    recommended: Type.TEnum<["window-pixel", "foreground", "desktop"]>;
    reasonCode: Type.TString;
  }>>;
  details: Type.TOptional<Type.TRecord<"^.*$", Type.TUnknown>>;
}>;
declare const ComputerUseCapabilityDescriptorSchema: Type.TObject<{
  contractVersion: Type.TLiteral<2>;
  provider: Type.TObject<{
    id: Type.TString;
    label: Type.TString;
    generation: Type.TString;
  }>;
  actions: Type.TArray<Type.TEnum<["screenshot", "left_click", "right_click", "middle_click", "double_click", "triple_click", "mouse_move", "left_click_drag", "left_mouse_down", "left_mouse_up", "scroll", "type", "key", "hold_key", "wait", "list_apps", "list_windows", "get_accessibility_tree", "get_cursor_position", "get_window_state", "launch_app", "kill_app", "bring_to_front", "set_value", "zoom", "get_browser_state", "browser_prepare", "browser_navigate", "browser_click", "browser_type", "browser_dialog", "browser_set_input_files", "browser_download", "browser_pointer", "escalate_scope", "get_recording_state", "start_recording", "stop_recording", "replay_trajectory", "invoke_menu", "run_steps"]>>;
  targets: Type.TArray<Type.TEnum<["screen", "window", "element", "browser"]>>;
  deliveryModes: Type.TArray<Type.TEnum<["background", "foreground"]>>;
  observations: Type.TArray<Type.TEnum<["image", "accessibility", "browser"]>>;
  features: Type.TObject<{
    recording: Type.TBoolean;
    agentCursor: Type.TBoolean;
    multiDisplay: Type.TBoolean;
  }>;
}>;
declare const ScreenSnapshotParamsSchema: Type.TObject<{
  executionId: Type.TOptional<Type.TString>;
  screenIndex: Type.TOptional<Type.TInteger>;
  maxWidth: Type.TOptional<Type.TInteger>;
  quality: Type.TOptional<Type.TNumber>;
  format: Type.TOptional<Type.TEnum<["jpeg", "png"]>>;
}>;
declare const ScreenSnapshotResultSchema: Type.TObject<{
  format: Type.TEnum<["jpeg", "png"]>;
  base64: Type.TString;
  displayFrameId: Type.TOptional<Type.TString>;
  screenIndex: Type.TOptional<Type.TNumber>;
  width: Type.TOptional<Type.TNumber>;
  height: Type.TOptional<Type.TNumber>;
  capturedAtMs: Type.TOptional<Type.TInteger>;
}>;
type ComputerActParams = Static<typeof ComputerActParamsSchema>;
type ComputerActResult = Static<typeof ComputerActResultSchema>;
type ComputerUseCapabilityDescriptor = Static<typeof ComputerUseCapabilityDescriptorSchema>;
type ScreenSnapshotParams = Static<typeof ScreenSnapshotParamsSchema>;
type ScreenSnapshotResult = Static<typeof ScreenSnapshotResultSchema>;
declare function parseComputerActParamsJSON(paramsJSON: string | null | undefined): ComputerActParams;
declare function parseScreenSnapshotParamsJSON(paramsJSON: string | null | undefined): ScreenSnapshotParams;
export { ComputerActParamsSchema as a, ComputerUseCapabilityDescriptor as c, ScreenSnapshotParams as d, ScreenSnapshotParamsSchema as f, ComputerActParams as i, ComputerUseCapabilityDescriptorSchema as l, ScreenSnapshotResultSchema as m, parseScreenSnapshotParamsJSON as n, ComputerActResult as o, ScreenSnapshotResult as p, COMPUTER_USE_V2_BASE_ACTION_NAMES as r, ComputerActResultSchema as s, parseComputerActParamsJSON as t, ComputerUseV2ActionName as u };