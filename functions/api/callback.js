// Cloudflare Pages Function: /api/callback
// Đổi mã code từ GitHub sang access_token và gửi lại cho cửa sổ Decap CMS.
// Cần cấu hình 2 biến môi trường GITHUB_CLIENT_ID và GITHUB_CLIENT_SECRET trên Cloudflare Pages.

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

export async function onRequestGet(context) {
  const { request, env } = context;
  const clientId = env.GITHUB_CLIENT_ID;
  const clientSecret = env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return new Response(
      renderPostMessageHtml('error', { error: 'Thiếu GITHUB_CLIENT_ID hoặc GITHUB_CLIENT_SECRET trên Cloudflare Pages.' }),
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
