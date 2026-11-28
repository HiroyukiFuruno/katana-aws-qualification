// 認証を待つ間の外観にだけ、保存済みセッションの利用者IDを使う。
function themeSessionOwner() {
  try {
    const owner = JSON.parse(localStorage.getItem('kaq.auth.v1'))?.user?.id;
    return typeof owner === 'string' && owner ? owner : null;
  } catch {
    return null;
  }
}

try {
  const owner = themeSessionOwner();
  const key = owner ? `katana-site-theme:${owner}` : 'katana-site-theme';
  const theme = localStorage.getItem(key);
  if (theme === 'light' || theme === 'dark') {
    document.documentElement.dataset.theme = theme;
  }
} catch {
  // 保存領域が使えない場合も、CSSで端末の配色を適用する。
}
