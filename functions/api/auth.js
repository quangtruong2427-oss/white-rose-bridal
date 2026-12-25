// Cloudflare Pages Function: /api/auth
// Chuyển hướng nhân viên sang trang đăng nhập GitHub OAuth cho Decap CMS.
// Cần cấu hình biến môi trường GITHUB_CLIENT_ID trên Cloudflare Pages Dashboard.

export async function onRequestGet(context) {
  const { request, env } = context;
  const clientId = env.GITHUB_CLIENT_ID;

  if (!clientId) {
    return new Response(
      'Thiếu biến môi trường GITHUB_CLIENT_ID trên Cloudflare Pages (Settings -> Variables and Secrets).',
      { status: 500, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    );
  }

  const url = new URL(request.url);
  const scope = url.searchParams.get('scope') || 'repo,user';
  const redirectUri = `${url.origin}/api/callback`;

  const githubAuthUrl = new URL('https://github.com/login/oauth/authorize');
  githubAuthUrl.searchParams.set('client_id', clientId);
  githubAuthUrl.searchParams.set('redirect_uri', redirectUri);
  githubAuthUrl.searchParams.set('scope', scope);

  return Response.redirect(githubAuthUrl.toString(), 302);
}
