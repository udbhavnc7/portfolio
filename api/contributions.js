/**
 * GitHub's own contribution calendar, proxied so the browser can read it
 * same-origin, without a token and without a third party's cache in between.
 *
 * The calendar is the one GitHub renders on a profile
 * (github.com/users/<user>/contributions), so counts and levels match the
 * profile exactly — including private contributions, when the account is set
 * to show them.
 *
 * Deployed as a Vercel function at /api/contributions.
 */

const DEFAULT_USER = "udbhavnc7";
const USER_PATTERN = /^[A-Za-z0-9-]{1,39}$/;
const CACHE_SECONDS = 60;
const MIN_DAYS = 300;

/** Pull { date, count, level } out of GitHub's calendar markup. */
export function parseContributions(html) {
  const cells = new Map();

  for (const tag of html.match(/<td[^>]*data-date="[^"]+"[^>]*>/g) ?? []) {
    const date = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const id = tag.match(/id="([^"]+)"/)?.[1];
    if (!date || !id) continue;
    const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0);
    cells.set(id, { date, count: 0, level: Math.min(Math.max(level, 0), 4) });
  }

  // each day carries a tooltip: "21 contributions on November 26th." or "No contributions on…"
  for (const [, id, raw] of html.matchAll(
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g
  )) {
    const cell = cells.get(id);
    if (!cell) continue;
    const text = raw.replace(/<[^>]+>/g, " ");
    const count = text.match(/([\d,]+)\s+contribution/);
    cell.count = count ? Number(count[1].replace(/,/g, "")) : 0;
  }

  return [...cells.values()].sort((a, b) => a.date.localeCompare(b.date));
}

async function fetchCalendar(user) {
  // No ?from/?to here: GitHub ignores those and answers with a calendar year.
  // The bare URL is the fifty-three week "last year" view shown on the profile.
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(user)}/contributions`,
    {
      headers: {
        // GitHub answers with an error page to unrecognised clients
        "User-Agent": "udbhav-portfolio (+https://github.com/udbhavnc7/portfolio)",
        Accept: "text/html",
      },
    }
  );

  if (!response.ok) throw new Error(`github responded ${response.status}`);

  const days = parseContributions(await response.text());
  if (days.length < MIN_DAYS) throw new Error(`incomplete calendar (${days.length} days)`);
  return days;
}

export default async function handler(req, res) {
  const user = String(req.query?.user ?? DEFAULT_USER);
  if (!USER_PATTERN.test(user)) {
    res.status(400).json({ error: "invalid user" });
    return;
  }

  try {
    const contributions = await fetchCalendar(user);
    res.setHeader(
      "Cache-Control",
      `public, max-age=0, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=600`
    );
    res.status(200).json({
      user,
      from: contributions[0].date,
      to: contributions[contributions.length - 1].date,
      total: { lastYear: contributions.reduce((sum, day) => sum + day.count, 0) },
      contributions,
    });
  } catch (error) {
    // never cache a failure: the page falls back to its public mirror instead
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: error instanceof Error ? error.message : String(error) });
  }
}
