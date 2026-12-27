CHANGELOG.md v2.8.0 (Last Rev: 2026-12-27)

# Changelog

Newest first. Versions are Major.Minor.Patch, always three places. Dates are YYYY-MM-DD.

## v2.8.0 - 2026-12-27

### Added
- Subnet Planner: a line showing where the address block starts and ends, column headings on the subnet rows, and an address map of the block with a numbered key.

### Changed
- Subnet Planner results are in address order with Name, Devices Needed, Subnet, Usable Range, and Spare. Netmask, Broadcast, and Usable are behind Show Details.
- The planner says "devices" instead of "hosts".

## v2.7.0 - 2026-12-10

### Added
- Password Generator: PIN type, a custom symbol list, and 5 or 10 results at once with Copy All.
- Installed app only: header clears the status bar, no rubber-band scrolling, and the header and menu are not selectable.

### Changed
- Storage / RAM is now Data Conversions (links to `#storage` still work).
- Password Generator is one card with a Type menu. It no longer has Copy Results, so passwords only leave through their own copy buttons.
- Home lists tools as tiles by group. Port Reference, IP Reference, Quick Links, and SSL Certificate Checker moved to a new Reference group.
- The header logo and title open this site's home; ilhs.app stays on the right and is linked from the footer.
- The footer stays at the bottom of the window (except on phones and short windows).
- Drop-down lists are styled to match the site in Chrome and Edge; the subnet sizes line up in columns.

### Fixed
- Labels squeezed boxes in two-column cards, cutting off examples and menu choices.
- Commands and record names wrapped across lines.
- Pages shifted sideways depending on whether they had a scrollbar.

## v2.6.0 - 2026-12-10

### Added
- IPv4 Subnet: a list of every range of the chosen size, with the row holding your address highlighted. "Show Ranges Within" picks the block (for example every /27 inside a /22).
- IPv4 Subnet: binary netmask and reverse DNS (PTR) name.
- A Reset button on every tool with inputs.
- README: running without Git, LAN access, and general nginx steps.

### Changed
- IPv4 Subnet: the prefix box is now a Subnet Size menu showing each prefix with its netmask.

### Fixed
- Typing a prefix after the address (10.0.0.5/22) in the IPv4 or IPv6 box was cut short at the first digit.
- Clear All and Restore Examples reset only the example rows; they now reset the whole tool.
- "Skip to Content" jumped to Home.
- On phones the header logo link was narrower than the 44 px tap target.
- The Resolutions "Show All" button did not update the share link.
- A hand-typed camera bitrate left the old stream selected in the menu.
- Percentages and hours above their limits (efficiency, recording share, battery wear, change rate, DMARC percent), planning years above 50, and negative PoE budget or UPS rating are now rejected with a message.

## v2.5.0 - 2026-12-03

### Added
- Install App button in the header (Chrome and Edge, hidden once installed or when the browser offers no install).
- Manifest: `id`, categories, and app-icon shortcuts to Subnet Planner and Wi-Fi QR Code; a real maskable icon with safe-zone padding.

### Changed
- The service worker is now network-first with the cache as the offline fallback, so a deploy shows on the next load instead of one load later. Offline navigation falls back to the cached page.

## v2.4.5 - 2026-11-26

### Changed
- Capitalization follows the two-tier ILHS guideline: labels, buttons, tags, and menus keep the strict short-word rule; headlines and titles use headline style ("Add It Up", "Compare Two Sizes", "How Long Will It Take?", "What Speed Do I Need?"). The footer mark is "FOSS For All" again, as approved.

## v2.4.4 - 2026-11-26

### Changed
- Title case follows the owner's short-word rule on every ILHS site: words of 3 letters or fewer are lowercase in titles, buttons, and labels ("Add it up", "Look up", "Check a Domain", "Clear all"), words of 4 or more are capitalized. The first word, acronyms, Mac, I, and unit symbols are kept. Result labels follow it too ("Data Read From Surviving Disks"). The footer mark reads "FOSS for all".

## v2.4.3 - 2026-11-26

### Changed
- The SSL Certificate Checker link (menu and Home) now goes to https://sslchecker.ilhs.app/, the checker's new home (sslchecker.syshost.app redirects there). Its Home summary now matches what it does: decode pasted certificates, chains, and .ovpn files.

## v2.4.2 - 2026-11-26

### Changed
- Footer follows the shared ILHS Site Footer (Sizing Spec v2), the same on ilhs.app, calc.ilhs.app, and sslchecker.ilhs.app. The lines are: the app's tagline with the version and build time; then FOSS For All with the copyright; then info@ilhs.app and the GitHub link. The last two join into one line from 600 px wide. The "Want a tool added or found a mistake?" question is gone; the email link stays.

## v2.4.1 - 2026-11-25

### Fixed
- Footer on phones: one short centered line per item (version and build time, the feedback question, then the email and GitHub links) instead of a long third line that wrapped unevenly to the screen edges. The footer now says "Version 2.4.1, built ..."; the app name is already in the header.

## v2.4.0 - 2026-11-25

### Added
- **Home page**, the new default: every tool grouped as on the menu, each with a one-line summary, in balanced columns at full width (the side menu steps aside on Home). Old links without a tool name open Home.

### Changed
- **ILHS Shared Sizing Spec v2.0.0** (drafted in ilhs-internal, owner review 2026-11-25): smaller headline and spacing tokens, a 1.15x big-screen cap instead of 1.25x, and page budgets. Page titles are 34 px at 1080p (the spec's page title size) instead of 44 px.
- **Header** is one 56 px row at every width; on phones the ILHS mark stands in for the wordmark and the ilhs.app link goes (the mark already links there). It was 139 px on a 390 px phone.
- **Footer** is two short lines (tagline, then version, feedback, and source links inline): 91 px at 1080p and 100 px on phones, from 219 and 197 px. Footer and in-text links are 24 px tall (WCAG 2.2 AA) instead of 44 px each.
- Cards use the card padding token again (16 to 24 px).

## v2.3.1 - 2026-11-25

### Fixed
- On phones and tablets, switching tools no longer opens the keyboard: the first box is focused only with a mouse or trackpad.
- On phones, data tables (IP Reference, Port Reference, resolutions, planner results, DNS and email tables) show as stacked rows with the column name beside each value, so nothing scrolls sideways.
- Monospaced values in tables use one size step down, so they no longer look larger than the text beside them.

## v2.3.0 - 2026-11-25

Owner feedback from testing 2.2.0 on staging.

### Added
- **IPv6 Toolkit:** is this address in that prefix, EUI-64 addresses (moved from the IPv6 Planner), and a random unique local (ULA) /48 generator.
- **IP Reference:** public DNS resolvers (IPv4 and IPv6, with what each filters), NTP servers, test servers (public IP, speed, IPv6 readiness, iperf3), and reserved IPv4 and IPv6 ranges. The resolver tables moved here from the IPv4 and IPv6 Subnet pages.
- **Quick Links:** other useful sites and free tools (Shodan, Censys, SecurityTrails, crt.sh, MxToolbox, VirusTotal, AbuseIPDB, BGP tools, SSL Labs, Angry IP Scanner, Nmap, Wireshark, and more), opening in a new tab.
- **Power and Heat:** BTU/hr, cooling tons, VA, amps at a chosen voltage, and the smallest breaker under the 80% rule.
- **Switch Port Planner:** ports needed with growth headroom and how many switches, with ports held back for uplinks or stacking.
- **Clear All** and **Restore Examples** buttons on tools with example rows (Subnet Planner, Storage / RAM, Uptime / SLA, PoE and UPS).
- Wi-Fi QR Code: an optional sign title (for example "Family Home") printed above "Wi-Fi".
- Footer link to the source code on GitHub.

### Changed
- **Example values are placeholders:** boxes show a grey example and the tool shows its result, but typing replaces the example instead of having to delete it first. Settings that link to each other (chmod, Number Bases, password length) keep real values.
- **Network menu order:** Subnet Planner, IPv4 Subnet, IPv4 Toolkit, IPv6 Subnet, IPv6 Toolkit, MAC Address, Port Reference, IP Reference, Quick Links, SSL Certificate Checker. The IPv6 Planner's prefix split is now part of Subnet Planner; old `#v6plan` links open Subnet Planner.
- Resolutions moved from its own Display group into Utilities.
- **Title case:** articles, short conjunctions, and prepositions are lowercase in the middle of titles and labels ("PoE Budget and UPS Runtime", "DNS and Email").
- **Sizing:** tool titles use the h2 size (24 to 32 px instead of 30 to 44 px); buttons are 44 px tall with smaller text; cards, form labels, and result tables are more compact; text boxes are 16 px or larger so iPhones do not zoom in when one is tapped.
- PoE class choices show the watts first, so the useful part is visible in a narrow box.
- **Copy Results** now includes check lists (email tools) and a link back to the tool with the same inputs, and says "No results yet." instead of copying only the title. On Wi-Fi QR Code it copies the network name and security type, never the password.

### Fixed
- Result values such as "8 h 45 min 58 s" wrapped onto two lines in narrow cards, and long IPv6 addresses widened the page at tablet widths: key/value tables now use fixed columns.

## v2.2.0 - 2026-11-25

### Added
- Wi-Fi QR Code prints as a one-page sign: a heading you choose, the code, the network name, and the password (optional, on by default). Network names over 32 bytes and WPA passwords over 63 characters are now flagged; a 64 digit hex key is accepted.
- IPv6 Subnet shows the address type (global unicast, unique local, link-local, multicast with its scope, documentation, NAT64, 6to4, Teredo, IPv4-mapped, loopback, and more), any embedded IPv4 address, the reverse DNS (ip6.arpa) name, and how many /64 networks a shorter prefix holds. It accepts zone IDs (fe80::1%eth0), square brackets, and dotted IPv4 tails (::ffff:192.0.2.1).
- IPv6 Planner lists subnets with their number and hex subnet ID, and can start at any subnet number (for example subnet 43 of a /48 split into /64s).
- "Run It Yourself" in README.md: run locally, run the tests, and host your own copy on any static web server or your own Cloudflare Worker.
- Standard repository files: AGENTS.md, docs/ARCHITECTURE.md, docs/DESIGN.md, docs/DECISIONS.md, docs/ROADMAP.md, docs/RUNBOOK.md, and .gitattributes (LF line endings).

### Changed
- Form field borders meet the WCAG 1.4.11 non-text contrast minimum of 3:1 in both themes (they were about 1.4:1).
- Printing always uses the light palette, so a page printed from dark mode no longer comes out with light text on white paper. Menus, buttons, and notes are left off printouts.
- On phones, key/value results put the label above the value, so addresses such as 192.168.1.10 no longer break in the middle; data tables keep whole words and scroll instead of splitting words letter by letter.
- CLAUDE.md is now a thin wrapper around AGENTS.md; MEMORY.md was retired (decisions moved to docs/DECISIONS.md, open questions to docs/ROADMAP.md).

### Fixed
- `tests/worker.test.js` failed on Windows (a drive-letter path passed to `import()`); `tests/site.test.js` failed when a Windows checkout mixed line endings.
- A malformed link such as `#%E0` stopped the page from routing (`decodeURIComponent` threw); unknown links now open the first tool.

### Removed
- Unused code: `Calc.Units.convert`, `Calc.UI.fmt`, an unreachable return in `formatBps`, `totalAddressesStr` in IPv6 results, and duplicate change listeners in chmod and Number Bases.

## v2.1.0 - 2026-11-12

### Added
- Staging site setup for the ILHS website baseline: a `staging` branch, a `calculator-staging` Worker in `wrangler.jsonc` (`env.staging`, served at calc-staging.ilhs.app behind Cloudflare Access), and `docs/DEPLOYMENT.md` with the owner's Cloudflare steps. The staging Worker sends `X-Robots-Tag: noindex, nofollow` and a disallow-all `robots.txt`.
- `SECURITY.md` and `/.well-known/security.txt` (expires 2027-11-12), `robots.txt`, `SITE.md`, and an MIT `LICENSE` (owner decision 2026-11-12).
- Dependabot for GitHub Actions, aimed at `staging`.
- `tests/worker.test.js`: every redirect domain 301s to calc.ilhs.app with the path kept, security headers on every response, and staging noindex.

### Changed
- Releases go staging first: pull requests into `staging`, the owner tests on calc-staging.ilhs.app, then `staging` into `main` (see `CLAUDE.md`).
- Previews off on both Workers (ILHS website baseline v1.2.0 rule 13): `docs/DEPLOYMENT.md` now requires turning off non-production branch builds on the live and staging Workers, with a check that no preview links remain; `SITE.md` records the baseline version.
- Tests workflow on `actions/checkout@v7` and `actions/setup-node@v7`, runs on pushes to `staging` too, with a 5 minute limit.
- File header and changelog dates for 2026-11-12 work corrected to US Eastern (they had used the UTC date).

## v2.0.0 - 2026-11-12

### Added
- 20 new tools, grouped in a side menu: Subnet Planner (VLSM and route summarization), IPv4 Toolkit (IP in subnet, range to CIDR, ACL wildcards), IPv6 Planner (prefix splits, EUI-64), MAC Address, Port Reference, DNS Lookup, Email Security (SPF with lookup counting, DKIM, DMARC, MX, MTA-STS, TLS-RPT, BIMI, plus SPF and DMARC builders), Email Header Analyzer, Transfer Time, Backup Storage, Camera / NVR Storage, Uptime / SLA, PoE Budget and UPS Runtime, Time Decoder, Cron Explainer, chmod Permissions, Number Bases, Password and Passphrase Generator, Encode / Decode / Hash, and Wi-Fi QR Code.
- RAID rebuild time and read-error risk; pixel density (PPI) on the Resolutions tool.
- Share links: every tool keeps its inputs in the URL (`#tool?field=value`) with a Copy Link button. Passwords, pasted headers, and encoder input are never put in links.
- Copy Results per tool and a copy button on every result row.
- Search all tools with Ctrl K or /.
- Works offline (service worker) and can be installed as an app (web manifest, icons).
- Unit and site-integrity tests (`node --test tests/*.test.js`) and a GitHub Actions workflow that runs them.
- Security headers from the Worker, matching ilhs.app's policy.
- Feedback line in the footer pointing to info@ilhs.app; link to the SSL Certificate Checker.
- Browser checks for future sessions: `tests/browser-conformance.js` (ILHS sizing conformance and axe-core WCAG 2.2 AA) and `tests/browser-e2e.js`.

### Changed
- ILHS branding: the ilhs.app colors, fonts, header with the ILHS mark, and the ILHS Shared Sizing Spec. The favicon keeps the calculator glyph in ILHS colors.
- Passed the ILHS brand check (Brand Guide section 10) and the Sizing Spec Conformance Checklist: brand palette only (dropped a non-brand green), Title Case UI labels, buttons sized per the spec, every button and link at least 44 x 44 px, tool titles at the 44 px page-title size, example data on example domains and documentation IP ranges, no exclamation marks, no drop shadows, and file headers with versions. No horizontal scroll or clipping at all 22 test sizes plus 320 px in both themes; zoom grows the page at every step; axe-core WCAG 2.2 AA passes on all 25 tools in both themes (added a missing label and keyboard-focusable scrolling tables).
- IPv4, IPv6, and RAID now update as you type (no Calculate buttons), like the rest of the tools.
- RAID disk size defaults to TB (drive label units).
- Code split into logic modules (`js/*.js`) and per-group page wiring (`js/ui/*.js`).

## v1.2.0 - 2026-10-29

### Added
- **Resolutions** tab: pick an aspect ratio to list its standard resolutions with names and use cases, or type a resolution (for example `3440x1440`) to get its exact and decimal aspect ratio, the nearest standard ratio (flagging nominal ratios such as ultrawide "21:9"), orientation, pixel count, and its standard name and use case. Tapping a listed resolution looks it up.
- Cloudflare Workers deploy config: `wrangler.jsonc`, `.assetsignore`, and a small Worker (`worker/index.js`). Fixes the Workers Builds failure "Missing entry-point to Worker script or to assets directory".
- `calc.ilhs.app` is the primary domain: every other custom domain on the Worker 301-redirects to it, keeping path and query (`PRIMARY_HOST` in `wrangler.jsonc`).
- The Worker adds a `Last-Modified` header (the deployed version's upload time), so the footer build time shows on Cloudflare, whose static assets send only an `ETag`.

### Changed
- Rebranded from "IT Calculator" to "IT Reference Calculator" (page title, header, footer, docs) to go with the repository rename from `calculator` to `IT-Reference-Calculator`.

## v1.1.0 - 2026-09-26

### Changed
- Rebuilt the Storage / RAM tab as three live tools (no Calculate button): **Convert a size** (all binary and decimal units side by side, best unit highlighted), **Add it up** (quantity x size line items with presets for common DIMMs and drives), and **Compare two sizes** (left over, percent used, how many fit).
- Unit dropdown groups relabeled "Binary (OS / RAM)" and "Decimal (drive labels)" to explain which to pick.
- Browser tab title shortened to "IT Calculator".
- Footer now reads "It will not get any easier than this" with the app name, version, and build date/time.

### Added
- `favicon.svg` site icon.
- `js/version.js` holding the app version.
- `README.md` and `CHANGELOG.md`.

### Fixed
- The old storage chain calculator multiplied and divided sizes by sizes (e.g. `1 GiB x 1 GiB`), producing meaningless results displayed as bytes.

## v1.0.0 - 2026-09-07

### Added
- Initial release: IPv4/IPv6 subnetting, public DNS resolver tables, RAID/JBOD sizing, and storage/RAM unit math.
