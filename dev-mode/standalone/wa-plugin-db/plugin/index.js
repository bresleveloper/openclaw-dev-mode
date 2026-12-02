// WhatsApp Recorder: an OpenClaw plugin that stores every WhatsApp message in a local
// SQLite database and saves media files to folders. It only listens; it never sends messages.
import { createRecorder, PLUGIN_ID } from "./lib/recorder.js";

export default {
  id: PLUGIN_ID,
  name: "WhatsApp Recorder (database and media)",
  description:
    "Records every WhatsApp message into a local SQLite database and saves media files to folders.",
  register(api) {
    // Only a live load records. Setup, discovery and metadata loads must stay side-effect free.
    if (api.registrationMode && api.registrationMode !== "full") {
      return;
    }
    const recorder = createRecorder({
      pluginConfig: api.pluginConfig,
      logger: api.logger,
      runtimeContexts: api.runtime?.channel?.runtimeContexts,
      resolveStateDir: () => api.runtime?.state?.resolveStateDir?.(),
    });
    // Subscribe now: WhatsApp starts connecting before plugin services are started.
    recorder.watch();
    api.registerService({
      id: PLUGIN_ID,
      start: (ctx) => recorder.start(ctx),
      stop: () => recorder.stop(),
    });
  },
};
