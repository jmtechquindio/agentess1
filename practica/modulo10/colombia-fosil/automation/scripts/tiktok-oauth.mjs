/**
 * TikTok OAuth v2 helper for Colombia Fósil.
 *
 * Usage:
 *   1) Print authorization URL:
 *      node automation/scripts/tiktok-oauth.mjs --auth-url --client-key <KEY>
 *   2) Exchange authorization code:
 *      node automation/scripts/tiktok-oauth.mjs --exchange-code <CODE> --client-key <KEY> --client-secret <SECRET>
 */

const DEFAULT_REDIRECT_URI = 'https://jmtechquindio.github.io/colombia-fosil-web/oauth/tiktok/';
const DEFAULT_SCOPES = 'user.info.basic,video.publish,video.upload';

function getArg(argv, flag) {
  const idx = argv.indexOf(flag);
  return idx !== -1 && argv[idx + 1] ? argv[idx + 1].trim() : '';
}

function buildAuthUrl({ clientKey, redirectUri, scopes }) {
  const params = new URLSearchParams({
    client_key: clientKey,
    scope: scopes,
    response_type: 'code',
    redirect_uri: redirectUri,
    state: 'colombia_fosil_tiktok',
  });
  return `https://www.tiktok.com/v2/auth/authorize/?${params.toString()}`;
}

async function exchangeCode({ code, clientKey, clientSecret, redirectUri }) {
  const res = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      'cache-control': 'no-cache',
    },
    body: new URLSearchParams({
      client_key: clientKey,
      client_secret: clientSecret,
      code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`TikTok OAuth exchange failed (HTTP ${res.status}): ${JSON.stringify(data)}`);
  }
  return data;
}

async function main() {
  const argv = process.argv.slice(2);
  const clientKey = getArg(argv, '--client-key') || process.env.TIKTOK_CLIENT_KEY || '';
  const clientSecret = getArg(argv, '--client-secret') || process.env.TIKTOK_CLIENT_SECRET || '';
  const redirectUri = getArg(argv, '--redirect-uri') || process.env.TIKTOK_REDIRECT_URI || DEFAULT_REDIRECT_URI;
  const scopes = getArg(argv, '--scopes') || DEFAULT_SCOPES;

  if (argv.includes('--auth-url')) {
    if (!clientKey) throw new Error('Missing --client-key or TIKTOK_CLIENT_KEY');
    console.log(buildAuthUrl({ clientKey, redirectUri, scopes }));
    return;
  }

  const code = getArg(argv, '--exchange-code');
  if (code) {
    if (!clientKey || !clientSecret) {
      throw new Error('Missing TIKTOK_CLIENT_KEY or TIKTOK_CLIENT_SECRET');
    }
    const tokens = await exchangeCode({ code, clientKey, clientSecret, redirectUri });
    console.log(
      JSON.stringify(
        {
          open_id: tokens.open_id,
          scope: tokens.scope,
          expires_in: tokens.expires_in,
          refresh_expires_in: tokens.refresh_expires_in,
          has_access_token: Boolean(tokens.access_token),
          has_refresh_token: Boolean(tokens.refresh_token),
        },
        null,
        2
      )
    );
    return;
  }

  throw new Error('Specify --auth-url or --exchange-code <code>');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
