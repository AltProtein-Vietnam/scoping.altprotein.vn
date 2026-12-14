// Explicit developer convenience only; never run against a remote environment.
const origin = 'http://127.0.0.1:4321';
const setup = () =>
  fetch(`${origin}/_emdash/api/setup/dev-bypass`, {
    method: 'POST',
    headers: { 'X-EmDash-Request': '1', Origin: origin },
  });
// On an empty local D1, EmDash 1.7 saves the report and then fails the request when indexing
// its media usage would exceed D1's per-request query budget; a second call completes setup.
let response = await setup();
if (!response.ok) response = await setup();
if (!response.ok) throw new Error(`Local setup failed (${response.status}). Start pnpm dev first.`);
console.log('Report imported into local D1. Existing content was preserved.');
console.log(
  `Open ${origin}/_emdash/api/auth/dev-bypass?redirect=/_emdash/admin to use the local test editor.`,
);
