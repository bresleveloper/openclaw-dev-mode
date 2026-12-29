import { isRecord } from "openclaw/plugin-sdk/string-coerce-runtime";
// extensions/acpx/src/harness-config-option.ts
function readAcpSelectOption(configOptions, category) {
	if (!Array.isArray(configOptions)) return;
	const option = configOptions.filter(isRecord).find((entry) => entry.category === category);
	if (option?.type !== "select" || typeof option.id !== "string" || !option.id || typeof option.currentValue !== "string" || !Array.isArray(option.options)) return;
	const values = option.options.flatMap((item) => {
		if (!isRecord(item)) return [];
		return (Array.isArray(item.options) ? item.options : [item]).flatMap((choice) => isRecord(choice) && typeof choice.value === "string" ? [choice.value] : []);
	});
	return {
		id: option.id,
		currentValue: option.currentValue,
		values
	};
}
export { readAcpSelectOption as t };
