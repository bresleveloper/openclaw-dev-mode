type ControlUiSettingsPlacement = {
  section: "memory";
  panel: "overview" | "memories";
} | {
  section: "channels";
  panel: "detail";
  channelId: string;
};
export { ControlUiSettingsPlacement as t };