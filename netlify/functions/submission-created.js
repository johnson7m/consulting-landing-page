// Netlify Forms is the receipt store. Do not read, log or forward event contents,
// even on deploys that inherit historical webhook settings.
export async function handler() {
  return { statusCode: 200, body: 'No forwarding configured.' };
}
