// From this waitlist's settings page. Don't edit it: copy it again instead.
// Nothing in this file is secret. The key only works from this site's domain.

const ENDPOINT = "https://join.durableqa.xyz"
const KEY = "wl_burn_e7e2237fe1e95f42363399fc"

/** Show this next to the button. It is saved with each signup. */
export const waitlistConsent = "Email me when Burn is ready to download, and about Burn updates."

export type WaitlistResult =
  | { ok: true }
  | {
      ok: false
      reason: "email" | "slow_down" | "closed" | "offline"
      /** Ready to show on the form. */
      message: string
    }

const messages = {
  email: "That email address doesn't look right.",
  slow_down: "Too many tries. Wait a minute, then try again.",
  closed: "This waitlist isn't open right now.",
  offline: "Couldn't reach the waitlist. Try again in a moment.",
}

/**
 * Sends one signup, and that puts them on the list. There is nothing to confirm.
 * Someone already on it gets the same answer.
 *
 * `trap` is the value of a hidden text field that people never see and bots
 * fill in.
 */
export async function joinWaitlist(input: {
  email: string
  source?: string
  trap?: string
}): Promise<WaitlistResult> {
  const fail = (reason: keyof typeof messages): WaitlistResult => ({
    ok: false,
    reason,
    message: messages[reason],
  })
  try {
    const response = await fetch(`${ENDPOINT}/v1/join`, {
      method: "POST",
      // Plain text keeps this a simple request, with no extra round trip.
      headers: { "content-type": "text/plain" },
      body: JSON.stringify({
        key: KEY,
        email: input.email,
        source: input.source,
        company: input.trap,
        campaign: campaign(),
      }),
    })
    if (response.ok) return { ok: true }
    const { reason } = (await response.json()) as { reason?: string }
    return fail(
      reason && reason in messages
        ? (reason as keyof typeof messages)
        : "offline"
    )
  } catch {
    return fail("offline")
  }
}

/** How many people are on the list, or null when this list keeps that private. */
export async function waitlistCount(): Promise<number | null> {
  try {
    const response = await fetch(`${ENDPOINT}/v1/count?key=${KEY}`)
    return response.ok
      ? ((await response.json()) as { count: number }).count
      : null
  } catch {
    return null
  }
}

function campaign() {
  const tags: Record<string, string> = {}
  if (typeof location === "undefined") return tags
  for (const [name, value] of new URLSearchParams(location.search))
    if (/^(utm_(source|medium|campaign|term|content)|ref)$/.test(name))
      tags[name] = value.slice(0, 100)
  return tags
}
