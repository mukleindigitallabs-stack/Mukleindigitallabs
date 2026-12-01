# Security Specification — Muklein Digital Labs Visit Tracking

## 1. Data Invariants
1. **Fixed Document Allowlist**: `/site_stats/{statId}` only permits `statId == 'global'`. `/page_stats/{pageKey}` only permits the 10 known public route keys (`home`, `services`, `work`, `process`, `about`, `insights`, `faqs`, `contact`, `privacy`, `terms`). Arbitrary document creation is denied.
2. **Strict Increment Integrity**: `totalViews` and `views` must start at `1` on document creation and can only advance by `+1` on update. `uniqueVisitors` can only increment by `0` or `+1` per visit update.
3. **Immutable Route Identity**: On `/page_stats/{pageKey}`, `route` must equal `pageKey` and both `route` and `label` are immutable after creation.
4. **Server-Enforced Timestamps**: `updatedAt` must always equal `request.time`.
5. **No Collection Scraping or PII**: `allow list` and `allow delete` are disabled (`false`) across all collections; zero PII (IP addresses, emails, user agents) is written to visit collections.

## 2. Adversarial Test Payloads ("Dirty Dozen")
All of the following must return `PERMISSION_DENIED`:
1. Creating `/site_stats/other_id` (non-singleton document ID).
2. Creating `/page_stats/arbitrary_slug` (route key outside allowlist).
3. Creating `/site_stats/global` with `totalViews: 99999` (counter inflation on create).
4. Updating `/site_stats/global` with `totalViews: existing.totalViews + 50` (jump > 1).
5. Updating `/site_stats/global` with `totalViews: existing.totalViews - 1` (decrement).
6. Updating `/site_stats/global` with `uniqueVisitors: existing.uniqueVisitors + 10` (visitor inflation).
7. Creating or updating `/site_stats/global` with an extra shadow field (`isAdmin: true`).
8. Creating `/page_stats/home` where `route: 'services'` mismatches `pageKey: 'home'`.
9. Updating `/page_stats/home` attempting to alter `route` or `label`.
10. Submitting a client-spoofed `updatedAt` timestamp not equal to `request.time`.
11. Attempting `list` (`getDocs`) on `/site_stats` or `/page_stats`.
12. Attempting `delete` on `/site_stats/global` or `/page_stats/home`.
