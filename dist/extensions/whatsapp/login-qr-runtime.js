// extensions/whatsapp/login-qr-runtime.ts
async function startWebLoginWithQr(...args) {
	const { startWebLoginWithQr: startWebLoginWithQrLocal } = await import("./.setup/login-qr-CYhR8gMW.mjs");
	return await startWebLoginWithQrLocal(...args);
}
async function waitForWebLogin(...args) {
	const { waitForWebLogin: waitForWebLoginLocal } = await import("./.setup/login-qr-CYhR8gMW.mjs");
	return await waitForWebLoginLocal(...args);
}
export { startWebLoginWithQr, waitForWebLogin };
