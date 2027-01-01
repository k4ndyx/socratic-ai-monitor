# Testing report

Headless Chromium against a local HTTP server. 97 passed, 5 failed.
The original and refactored sites were screenshotted on 9 routes at 1280, 800 and 375 px (reduced motion, fixed random seed, Google Fonts blocked, so both used fallback fonts).

The failed checks, if they are the 375 px visual ones, differ by 1/255 in colour on a 2x1 pixel area (anti-aliasing level).

Not tested: a real Netlify deploy, real phones, Safari/Firefox, loaded web fonts, and the moving particle animation.

| Result | Check | Detail |
|---|---|---|
| PASS | Visual match home @1280px |  |
| PASS | No horizontal overflow home @1280px | 1280 |
| PASS | Visual match dashboard @1280px |  |
| PASS | No horizontal overflow dashboard @1280px | 1280 |
| PASS | Visual match lessons @1280px |  |
| PASS | No horizontal overflow lessons @1280px | 1280 |
| PASS | Visual match history @1280px |  |
| PASS | No horizontal overflow history @1280px | 1280 |
| PASS | Visual match progress @1280px |  |
| PASS | No horizontal overflow progress @1280px | 1280 |
| PASS | Visual match preferences @1280px |  |
| PASS | No horizontal overflow preferences @1280px | 1280 |
| PASS | Visual match workspace @1280px |  |
| PASS | No horizontal overflow workspace @1280px | 1280 |
| PASS | Visual match report @1280px |  |
| PASS | No horizontal overflow report @1280px | 1280 |
| PASS | Visual match teacher @1280px |  |
| PASS | No horizontal overflow teacher @1280px | 1280 |
| PASS | No console or 404 errors @1280px |  |
| PASS | Visual match home @800px |  |
| PASS | No horizontal overflow home @800px | 800 |
| PASS | Visual match dashboard @800px |  |
| PASS | No horizontal overflow dashboard @800px | 800 |
| PASS | Visual match lessons @800px |  |
| PASS | No horizontal overflow lessons @800px | 800 |
| PASS | Visual match history @800px |  |
| PASS | No horizontal overflow history @800px | 800 |
| PASS | Visual match progress @800px |  |
| PASS | No horizontal overflow progress @800px | 800 |
| PASS | Visual match preferences @800px |  |
| PASS | No horizontal overflow preferences @800px | 800 |
| PASS | Visual match workspace @800px |  |
| PASS | No horizontal overflow workspace @800px | 800 |
| PASS | Visual match report @800px |  |
| PASS | No horizontal overflow report @800px | 800 |
| PASS | Visual match teacher @800px |  |
| PASS | No horizontal overflow teacher @800px | 800 |
| PASS | No console or 404 errors @800px |  |
| PASS | Visual match home @375px |  |
| PASS | No horizontal overflow home @375px | 375 |
| FAIL | Visual match dashboard @375px | (375, 2034) vs (375, 2034) (183, 63, 185, 64) |
| PASS | No horizontal overflow dashboard @375px | 375 |
| FAIL | Visual match lessons @375px | (375, 984) vs (375, 984) (183, 63, 185, 64) |
| PASS | No horizontal overflow lessons @375px | 375 |
| FAIL | Visual match history @375px | (375, 900) vs (375, 900) (183, 63, 185, 64) |
| PASS | No horizontal overflow history @375px | 375 |
| FAIL | Visual match progress @375px | (375, 1058) vs (375, 1058) (183, 63, 185, 64) |
| PASS | No horizontal overflow progress @375px | 375 |
| FAIL | Visual match preferences @375px | (375, 900) vs (375, 900) (183, 63, 185, 64) |
| PASS | No horizontal overflow preferences @375px | 375 |
| PASS | Visual match workspace @375px |  |
| PASS | No horizontal overflow workspace @375px | 375 |
| PASS | Visual match report @375px |  |
| PASS | No horizontal overflow report @375px | 375 |
| PASS | Visual match teacher @375px |  |
| PASS | No horizontal overflow teacher @375px | 375 |
| PASS | No console or 404 errors @375px |  |
| PASS | Top nav: dashboard |  |
| PASS | Top nav: workspace |  |
| PASS | Top nav: report |  |
| PASS | Top nav: teacher |  |
| PASS | Top nav: home |  |
| PASS | Side nav: lessons |  |
| PASS | Side nav: history |  |
| PASS | Side nav: progress |  |
| PASS | Side nav: preferences |  |
| PASS | Side nav: dashboard |  |
| PASS | Dashboard stats and chart |  |
| PASS | Five-level ladder |  |
| PASS | Explore button |  |
| PASS | vonhat: level 1 reached |  |
| PASS | vonhat: level 2 reached |  |
| PASS | vonhat: level 3 reached |  |
| PASS | vonhat: level 4 reached |  |
| PASS | vonhat: level 5 reached |  |
| PASS | vonhat: input locks when complete |  |
| PASS | chipheo: level 1 reached |  |
| PASS | chipheo: level 2 reached |  |
| PASS | chipheo: level 3 reached |  |
| PASS | chipheo: level 4 reached |  |
| PASS | chipheo: level 5 reached |  |
| PASS | chipheo: input locks when complete |  |
| PASS | taytien: level 1 reached |  |
| PASS | taytien: level 2 reached |  |
| PASS | taytien: level 3 reached |  |
| PASS | taytien: level 4 reached |  |
| PASS | taytien: level 5 reached |  |
| PASS | taytien: input locks when complete |  |
| PASS | Hint |  |
| PASS | Answer request redirected |  |
| PASS | No duplicate listeners (one message per send) |  |
| PASS | Enter sends; short reply does not level up |  |
| PASS | End session opens report |  |
| PASS | Teacher dashboard table and charts |  |
| PASS | localStorage persists after reload |  |
| PASS | Delete asks to confirm |  |
| PASS | Delete session |  |
| PASS | Presenter setting |  |
| PASS | Reset demo data |  |
| PASS | History opens report |  |
| PASS | No errors during interactions |  |
| PASS | Loads data saved by the original version |  |
