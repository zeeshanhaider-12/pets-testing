document.addEventListener('DOMContentLoaded', async () => {
  await initAppPage('settings.html', 'Profile Settings', 'Identity and security control');

  const form = document.getElementById('profile-form');
  const data = await apiFetch(API_BASE + 'profile.php');

  function clearPasswordErrors() {
    ['password', 'confirm_password'].forEach((field) => {
      const input = document.getElementById(field);
      const errorEl = document.getElementById(field + '-error');
      if (input) input.classList.remove('input-error');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    });
  }

  function isPasswordMessage(message) {
    const msg = (message || '').toLowerCase();
    return msg.includes('password') || msg.includes('match');
  }

  function setFieldError(fieldId, message) {
    clearPasswordErrors();
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + '-error');
    if (input) input.classList.add('input-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
    if (input) input.focus();
  }

  ['password', 'confirm_password'].forEach((field) => {
    document.getElementById(field).addEventListener('input', clearPasswordErrors);
  });

  if (data.success && data.user) {
    document.getElementById('username').value = data.user.username;
    document.getElementById('email').value = data.user.email;
    document.getElementById('account-meta').innerHTML =
      '<p><strong>Account ID:</strong> #' + data.user.id + '</p>' +
      '<p style="margin-top:0.35rem"><strong>Role:</strong> ' + escapeHtml(data.user.role) + '</p>';
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get('saved') === '1') {
    showAlert('page-alert', 'Profile updated successfully.', 'success');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearPasswordErrors();

    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm_password').value;

    if (password !== '' || confirmPassword !== '') {
      if (password === '') {
        setFieldError('password', 'Please enter a new password.');
        return;
      }
      if (confirmPassword === '') {
        setFieldError('confirm_password', 'Please confirm your new password.');
        return;
      }
      if (password !== confirmPassword) {
        setFieldError('confirm_password', 'Passwords do not match. Please try again.');
        return;
      }
      if (password.length < 6) {
        setFieldError('password', 'Password must be at least 6 characters.');
        return;
      }
    }

    const payload = {
      username: document.getElementById('username').value.trim(),
      email: document.getElementById('email').value.trim(),
      password,
      confirm_password: confirmPassword,
    };

    const res = await apiFetch(API_BASE + 'profile.php', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (!res.success) {
      if (isPasswordMessage(res.message)) {
        const field = (res.message || '').toLowerCase().includes('match')
          ? 'confirm_password'
          : 'password';
        setFieldError(field, res.message);
        return;
      }
      showAlert('page-alert', res.message, 'error');
      return;
    }

    showAlert('page-alert', res.message, 'success');
    setUserPill({ username: payload.username });
    document.getElementById('password').value = '';
    document.getElementById('confirm_password').value = '';
    clearPasswordErrors();
  });
});
