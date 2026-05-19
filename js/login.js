document.addEventListener('DOMContentLoaded', () => {
  initAppUI();
  const form = document.getElementById('login-form');
  const submitBtn = form.querySelector('button[type="submit"]');
  const submitLabel = submitBtn.textContent;

  const params = new URLSearchParams(window.location.search);
  const urlError = params.get('error');
  if (urlError) {
    showToast(decodeURIComponent(urlError), 'error');
  }

  const togglePwd = document.getElementById('toggle-pwd');
  const pwdInput = document.getElementById('password');
  if (togglePwd && pwdInput) {
    togglePwd.addEventListener('click', () => {
      const isHidden = pwdInput.type === 'password';
      pwdInput.type = isHidden ? 'text' : 'password';
      togglePwd.textContent = isHidden ? 'Hide' : 'Show';
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';

    try {
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value;

      const data = await apiFetch(API_BASE + 'login.php', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });

      if (data.success) {
        window.location.href = 'dashboard.html';
        return;
      }

      showToast(data.message || 'Invalid username or password.', 'error');
    } catch (err) {
      showToast('Login failed. Please try again.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
    }
  });

  (async () => {
    const session = await apiFetch(API.session);
    if (session.logged_in) {
      window.location.href = 'dashboard.html';
    }
  })();
});
