// extensions/whatsapp/login-qr-runtime.ts
async function startWebLoginWithQr(...args) {
	const { startWebLoginWithQr: startWebLoginWithQrLocal } = await import("./.setup/login-qr-DIEEsjkL.mjs");
	return await startWebLoginWithQrLocal(...args);
}
async function waitForWebLogin(...args) {
	const { waitForWebLogin: waitForWebLoginLocal } = await import("./.setup/login-qr-DIEEsjkL.mjs");
	return await waitForWebLoginLocal(...args);
}
async function recordQrLinkedOwner(...args) {
	const { recordQrLinkedOwner: recordQrLinkedOwnerLocal } = await import("./.setup/login-qr-DIEEsjkL.mjs");
	return await recordQrLinkedOwnerLocal(...args);
}
export { recordQrLinkedOwner, startWebLoginWithQr, waitForWebLogin };
