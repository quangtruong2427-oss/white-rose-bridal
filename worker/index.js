// Cloudflare Worker xử lý đăng nhập GitHub OAuth cho Decap CMS (/api/auth, /api/callback)
// và phục vụ toàn bộ website tĩnh từ Static Assets (env.ASSETS).
// Cần cấu hình 2 biến trên Cloudflare Dashboard (Settings -> Variables and Secrets):
//   - GITHUB_CLIENT_ID
//   - GITHUB_CLIENT_SECRET (chọn Secret)

function renderErrorHtml(title, detail) {
  return `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="utf-8" /><title>Lỗi đăng nhập GitHub</title></head>
<body style="font-family:sans-serif;padding:24px;line-height:1.6;">
  <h2 style="color:#b42318;">${title}</h2>
  <pre style="background:#f5f5f5;padding:12px;border-radius:6px;white-space:pre-wrap;">${String(detail)}</pre>
  <p>Hãy chụp màn hình này gửi lại để kiểm tra nhé.</p>
</body>
</html>`;
}

function renderSuccessHtml(token, userInfo = {}) {
  const content = JSON.stringify({ token, provider: 'github' });
  const message = `authorization:github:success:${content}`;
  const userRecord = JSON.stringify({
    backendName: 'github',
    token,
    login: userInfo.login || '',
    name: userInfo.name || userInfo.login || '',
    avatar_url: userInfo.avatar_url || '',
    useOpenAuthoring: false,
  });

  return `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="utf-8" /><title>Đăng nhập thành công</title></head>
<body style="font-family:sans-serif;padding:24px;line-height:1.6;">
<script>
(function() {
  var targetOrigin = window.location.origin;
  var sent = false;

  try {
    localStorage.setItem("decap-cms-user", ${JSON.stringify(userRecord)});
    localStorage.setItem("netlify-cms-user", ${JSON.stringify(userRecord)});
  } catch (e) {}

  function sendToken() {
    if (sent || !window.opener) return;
    sent = true;
    window.opener.postMessage(${JSON.stringify(message)}, targetOrigin);
  }

  function receiveMessage(e) {
    if (e.origin !== targetOrigin) return;
    sendToken();
    window.removeEventListener("message", receiveMessage, false);
  }

  window.addEventListener("message", receiveMessage, false);

  if (window.opener) {
    window.opener.postMessage("authorizing:github", targetOrigin);
    setTimeout(function() {
      if (!sent) {
        try { window.opener.location.href = targetOrigin + "/admin/#/"; } catch (e) {}
        window.close();
      }
    }, 1500);
  } else {
    window.location.replace(targetOrigin + "/admin/#/");
  }
})();
</script>
<p>Đăng nhập GitHub thành công! Đang chuyển về trang quản trị...</p>
<p><a href="/admin/#/">Bấm vào đây nếu trình duyệt không tự chuyển</a></p>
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
      renderErrorHtml('Thiếu cấu hình trên Cloudflare', 'Thiếu GITHUB_CLIENT_ID hoặc GITHUB_CLIENT_SECRET.'),
      { status: 500, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }

  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const ghError = url.searchParams.get('error');
  const ghErrorDesc = url.searchParams.get('error_description');

  if (ghError) {
    return new Response(
      renderErrorHtml('GitHub từ chối xác thực', `${ghError}: ${ghErrorDesc || ''}`),
      { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }

  if (!code) {
    return new Response(
      renderErrorHtml('Thiếu mã xác thực (code)', 'URL callback không có tham số ?code='),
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
        redirect_uri: `${url.origin}/api/callback`,
      }),
    });

    const data = await tokenRes.json();
    if (data.error || !data.access_token) {
      return new Response(
        renderErrorHtml('Không lấy được token từ GitHub', JSON.stringify(data, null, 2)),
        { status: 400, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }

    let userInfo = {};
    try {
      const userRes = await fetch('https://api.github.com/user', {
        headers: {
          Authorization: `token ${data.access_token}`,
          Accept: 'application/json',
          'User-Agent': 'white-rose-bridal-cms',
        },
      });
      if (userRes.ok) userInfo = await userRes.json();
    } catch (_) {}

    return new Response(
      renderSuccessHtml(data.access_token, userInfo),
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  } catch (err) {
    return new Response(
      renderErrorHtml('Lỗi kết nối GitHub', String(err)),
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
