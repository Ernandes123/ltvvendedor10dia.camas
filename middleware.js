// Protege todo o site com usuário e senha (Basic Auth).
// O login fica nas variáveis de ambiente SITE_USER e SITE_PASS da Vercel.
export const config = { matcher: '/:path*' };

export default function middleware(request) {
  const auth = request.headers.get('authorization');

  if (auth && auth.startsWith('Basic ')) {
    const decoded = atob(auth.slice(6));
    const sep = decoded.indexOf(':');
    const user = decoded.slice(0, sep);
    const pass = decoded.slice(sep + 1);

    if (
      process.env.SITE_USER &&
      process.env.SITE_PASS &&
      user === process.env.SITE_USER &&
      pass === process.env.SITE_PASS
    ) {
      return; // login correto: libera o site
    }
  }

  return new Response('Acesso restrito', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Area do cliente", charset="UTF-8"' },
  });
}
