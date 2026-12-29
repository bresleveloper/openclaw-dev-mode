// extensions/qwen/failover.ts
const classifyQwenFailoverReason = (context) => {
	const codes = [context.code, context.errorType].map((code) => code?.trim().toLowerCase());
	if ((context.status === 400 || context.status === 403) && codes.includes("arrearage") || context.status === 403 && codes.includes("allocationquota.freetieronly")) return "billing";
	if (context.status !== 429) return;
	if (codes.some((code) => code === "prepaidbilloverdue" || code === "postpaidbilloverdue")) return "billing";
	if (!codes.some((code) => code === "insufficient_quota" || code === "throttling.allocationquota")) return;
	if (/\bfree allocated quota exceeded\b/i.test(context.errorMessage)) return "billing";
	if (/\ballocated quota exceeded, please increase your quota limit\b/i.test(context.errorMessage) || /\byou exceeded your current quota, please check your plan and billing details\b/i.test(context.errorMessage)) return "rate_limit";
};
export { classifyQwenFailoverReason };
