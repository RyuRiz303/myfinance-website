const form = document.querySelector('#download-form');
const message = document.querySelector('#message');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const password = document.querySelector('#password').value.trim();
  if (!password) return;
  const button = form.querySelector('button');
  button.disabled = true;
  button.textContent = 'Memeriksa…';
  message.textContent = '';
  try {
    const response = await fetch('/api/download', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({password})
    });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || 'Password belum benar atau akses download belum diaktifkan.');
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'MyFinance.apk';
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
    message.textContent = 'Download dimulai. Terima kasih sudah membeli My Finance!';
  } catch (error) {
    message.textContent = error.message;
  } finally {
    button.disabled = false; button.innerHTML = '⬇ &nbsp; Download APK';
  }
});
