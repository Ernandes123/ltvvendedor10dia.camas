export const config = { matcher: '/:path*' };

export default function middleware(request) {
  const envUser = (process.env.SITE_USER || '').trim();
  const envPass = (process.env.SITE_PASS || '').trim();
  const auth = request.headers.get('authorization');

  if (envUser && envPass && auth && auth.startsWith('Basic ')) {
    const decoded = atob(auth.slice(6));
    const sep = decoded.indexOf(':');
    const user = decoded.slice(0, sep).trim();
    const pass = decoded.slice(sep + 1).trim();

    if (user.toLowerCase() === envUser.toLowerCase() && pass === envPass) {
      return;
    }
  }

  const status = envUser && envPass ? 'login incorreto' : 'variaveis nao encontradas';

  return new Response('Acesso restrito (' + status + ')', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Area do cliente", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
