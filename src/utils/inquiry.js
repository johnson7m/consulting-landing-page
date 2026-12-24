// Preserve native action URLs as the no-JS path. With JS, only navigate after
// a successful same-origin response. Never retry an ambiguous POST automatically.
export async function submitInquiry(form) {
  const fields = new FormData(form);
  fields.set('form-name', form.getAttribute('name'));
  const response = await fetch('/', {
    method: 'POST',
    mode: 'same-origin',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(fields).toString(),
    signal: AbortSignal.timeout(20000),
  });
  const receipt = form.getAttribute('action');
  if (!response.ok || (response.redirected && new URL(response.url).pathname !== receipt)) {
    throw new Error('Submission not confirmed');
  }
  window.location.assign(receipt);
}

export const inquiryError = 'We couldn’t confirm your request. Your entries are still here. Try again or email hello@visiblegap.com without sending private records.';
