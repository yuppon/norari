const form = document.querySelector('#contact-form');
const statusMessage = document.querySelector('#contact-status');
const submitButton = form.querySelector('button[type="submit"]');
const accessKey = form.dataset.accessKey.trim();

if (accessKey) {
  document.querySelector('#contact-unavailable').hidden = true;
  form.hidden = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    const fields = new FormData(form);
    if (!String(fields.get('message') ?? '').trim()) {
      statusMessage.dataset.state = 'error';
      statusMessage.textContent = 'お問い合わせ内容を入力してください。';
      form.elements.message.focus();
      return;
    }

    fields.set('access_key', accessKey);
    fields.set('subject', 'norari サイトからのお問い合わせ');
    fields.set('from_name', 'norari お問い合わせフォーム');

    submitButton.disabled = true;
    statusMessage.dataset.state = 'pending';
    statusMessage.textContent = '送信しています…';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Form submission failed');

      form.reset();
      statusMessage.dataset.state = 'success';
      statusMessage.textContent = 'お問い合わせを送信しました。ありがとうございます。';
    } catch {
      statusMessage.dataset.state = 'error';
      statusMessage.textContent = '送信結果を確認できませんでした。時間をおいて再試行してください。';
    } finally {
      submitButton.disabled = false;
    }
  });
}
