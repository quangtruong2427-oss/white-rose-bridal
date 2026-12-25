// Cloudflare Worker xử lý đăng nhập GitHub OAuth cho Decap CMS (/api/auth, /api/callback)
// và phục vụ toàn bộ website tĩnh từ Static Assets (env.ASSETS).
// Cần cấu hình 2 biến trên Cloudflare Dashboard (Settings -> Variables and Secrets):
//   - GITHUB_CLIENT_ID
//   - GITHUB_CLIENT_SECRET (chọn Secret)

function renderPostMessageHtml(status, content) {
  const payload = JSON.stringify(content);
  const message = `authorization:github:${status}:${payload}`;

  return `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="utf-8" /><title>Đang xác thực GitHub...</title></head>
<body>
<script>
(function() {
  function receiveMessage(e) {
    window.opener.postMessage(${JSON.stringify(message)}, e.origin);
    window.removeEventListener("message", receiveMessage, false);
  }
  window.addEventListener("message", receiveMessage, false);
  if (window.opener) {
    window.opener.postMessage("authorizing:github", "*");
  }
})();
</script>
<p>Đang hoàn tất đăng nhập... Nếu cửa sổ không tự đóng, hãy đóng thủ công và quay lại trang quản trị.</p>
</body>
</html>`;
}

async function handleAuth(request, env) {
  const clientId = env.GITHUB_CLIENT_ID;
  if (!clientId) {
    return new Response(
      'Thiếu biến môi trường GITHUB_CLIENT_ID trên Cloudflare (Settings -> Variables and Secrets).',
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

async function handleCallback(request, env) {
  const clientId = env.GITHUB_CLIENT_ID;
  const clientSecret = env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return new Response(
      renderPostMessageHtml('error', { error: 'Thiếu GITHUB_CLIENT_ID hoặc GITHUB_CLIENT_SECRET trên Cloudflare.' }),
      { status: 500, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }

  const url = new URL(request.url);
  const code = url.searchParams.get('code');

  if (!code) {
    return new Response(
      renderPostMessageHtml('error', { error: 'Không nhận được mã xác thực (code) từ GitHub.' }),
      { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }

  try {
    const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'white-rose-bridal-cms',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const data = await tokenRes.json();
    if (data.error || !data.access_token) {
      return new Response(
        renderPostMessageHtml('error', { error: data.error_description || data.error || 'Lỗi lấy token GitHub.' }),
        { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }

    return new Response(
      renderPostMessageHtml('success', { token: data.access_token, provider: 'github' }),
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  } catch (err) {
    return new Response(
      renderPostMessageHtml('error', { error: String(err) }),
      { status: 500, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/auth') {
      return handleAuth(request, env);
    }

    if (url.pathname === '/api/callback') {
      return handleCallback(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
