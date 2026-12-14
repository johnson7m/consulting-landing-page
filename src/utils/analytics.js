// Fire-and-forget. Never retain a history to replay after someone opts in.
export function trackEvent(event, properties = {}) {
  window.dispatchEvent(new CustomEvent('visible-gap-analytics', { detail: { event, properties } }));
}
