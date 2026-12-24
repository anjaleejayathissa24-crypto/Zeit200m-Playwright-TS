# Zeit200m Playwright tests

Playwright + TypeScript scaffold for browser, API, and regression coverage.

## Setup

1. Install Node.js (LTS).
2. Run `npm install`.
3. Configure `PARTNER_BASE_URL` and `TESTHUB_BASE_URL` in `.env`. Chromium runs
   the suite against both frontends. `API_BASE_URL` is shared and optional;
   set it to the backend origin if API routes are not proxied through the
   partner frontend.
4. Install the browsers with `npx playwright install chromium firefox webkit`.
5. Run `npm test`.

The suite runs serially to avoid overloading the shared test environment.
Authenticated browser state is created once per project worker and reused across
authenticated tests, reducing repeated login requests. Tests navigate directly to
the route they exercise instead of loading the dashboard during fixture setup.
Firefox and WebKit run the `@cross-browser` smoke test against the partner
frontend; Chromium runs the full suite against both frontends.

Authenticated tests select `PARTNER_TEST_USER_EMAIL` /
`PARTNER_TEST_USER_PASSWORD` or `TESTHUB_TEST_USER_EMAIL` /
`TESTHUB_TEST_USER_PASSWORD` according to the active project. Shared
`TEST_USER_EMAIL` / `TEST_USER_PASSWORD` values can be used as a fallback.
Login-negative tests use one reserved, nonexistent `.test` account per
frontend by default; `PARTNER_INVALID_TEST_USER_*` and
`TESTHUB_INVALID_TEST_USER_*` can override these values. Never commit actual
credentials or authenticated browser state.

Known feature paths default to the sidebar routes `/dashboard`,
`/development-task`, `/reporting-tasks`, `/brand`, `/users`, `/groups`, and
`/announcements`. Set a corresponding `*_ROUTE` in `.env` to override one.
Use `GROUP_MANAGEMENT_ROUTE` to override `/groups`; the previous `TEAMS_ROUTE`
setting remains supported as an alias.
Some accounts are role-restricted: when a direct route redirects to the
dashboard and is absent from that account's navigation, feature checks verify
the restricted state. Comments, attachments, and settings have no confirmed
route in the current app, so those specs remain skipped until their paths are
configured. Those tests currently verify that the account navigation does not
expose those modules. API checks use the observed authenticated endpoints by
default; `*_API_ENDPOINT` values can override them, and `API_BASE_URL` can be
set for a separate API origin.

Page objects and components use accessible roles and labels where possible;
pass a `Locator` to a component constructor when the application's markup
needs a custom locator.

## Commands

- `npm test` — run tests
- `npm run test:headed` — run with a visible browser
- `npm run test:ui` — open Playwright UI mode
- `npm run test:report` — view the HTML report
- `npm run typecheck` — type-check the project

Never commit real credentials or authenticated browser state. `.env` and
generated test output are ignored by Git.
