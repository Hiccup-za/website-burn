declare global {
  interface Window {
    databuddy?: {
      track: (name: string, properties?: Record<string, unknown>) => void
    }
  }
}

/** Fire a Databuddy custom event; no-ops if the tracker script has not loaded. */
export function trackEvent(name: string, properties?: Record<string, unknown>) {
  if (process.env.NODE_ENV === 'development') {
    console.log('[databuddy]', name, properties ?? {})
  }
  try {
    window.databuddy?.track(name, properties)
  } catch {
    // Tracker not ready or blocked — ignore.
  }
}