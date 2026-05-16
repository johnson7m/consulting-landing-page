export function trackEvent(eventName, properties = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...properties,
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, properties);
  }

  window.dispatchEvent(
    new CustomEvent("visible-gap-analytics", {
      detail: {
        event: eventName,
        properties,
      },
    }),
  );
}
