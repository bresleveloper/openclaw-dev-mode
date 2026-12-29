import { i as createControlUiTelemetryRelay, n as CONTROL_UI_TELEMETRY_EXPORT_METHOD, r as ControlUiTelemetryInputError, t as createDiagnosticsOtelService } from "./.setup/runtime-api-BkUXD6BE.mjs";
import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
// extensions/diagnostics-otel/index.ts
var diagnostics_otel_default = definePluginEntry({
	id: "diagnostics-otel",
	name: "Diagnostics OpenTelemetry",
	description: "Export diagnostics events to OpenTelemetry",
	register(api) {
		const controlUiRelay = createControlUiTelemetryRelay();
		const service = createDiagnosticsOtelService(controlUiRelay);
		api.registerService({
			...service,
			async start(ctx) {
				const dropped = await controlUiRelay.starting(async () => service.start(ctx));
				if (dropped > 0) ctx.logger.warn(`diagnostics-otel: dropped ${dropped} Control UI telemetry batches received while starting`);
			}
		});
		api.registerGatewayMethod(CONTROL_UI_TELEMETRY_EXPORT_METHOD, ({ params, respond }) => {
			if (!controlUiRelay.accepting) {
				respond(false, void 0, {
					code: "UNAVAILABLE",
					message: "Control UI tracing is off. Set diagnostics.otel.controlUi with an OTLP trace exporter.",
					details: { reason: "control-ui-tracing-off" }
				});
				return;
			}
			try {
				respond(true, controlUiRelay.relay(params));
			} catch (error) {
				if (!(error instanceof ControlUiTelemetryInputError)) throw error;
				respond(false, void 0, {
					code: "INVALID_REQUEST",
					message: error.message
				});
			}
		}, { scope: "operator.write" });
	}
});
export { diagnostics_otel_default as default };
