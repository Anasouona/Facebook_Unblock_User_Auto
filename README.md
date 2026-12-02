# Facebook Bulk Unblock

A lightweight JavaScript snippet that unblocks users from your Facebook block list automatically, directly from the browser console, no extensions or installs required.

![Example console output](docs/demo.png)

*Example console output of one run by **Anas AounAlsoud**, Information Security Expert.*

> ✅ **Tested** on a real Facebook account with **4,200 blocked users**.
> The account was not banned during testing. If Facebook shows a temporary rate limit, the script detects it and stops automatically.
> It's best to work in batches: after every 300 unblocks, refresh the page and repeat the steps.

## Features
- Unblocks users in batches (300 per run by default)
- Randomized delays between actions to mimic human behavior
- Automatic pause every 50 unblocks
- Detects Facebook rate limiting and stops safely
- Hides processed rows to keep the page fast on long lists
- Can be stopped at any time with `stopUnblock = true`

## Usage
1. Open your Facebook blocking settings on desktop (English UI).
2. Open DevTools (`F12`) → **Console**.
3. Paste the contents of [`unblock.js`](unblock.js) and press `Enter`.
4. The script stops automatically after 300 unblocks.
5. Refresh the page (`F5`) and repeat steps 2 and 3 for the next batch.

To stop at any time: type `stopUnblock = true` and press `Enter`.

## Configuration
```js
const MAX = 300;                          // accounts per run
const MIN_WAIT = 10000, MAX_WAIT = 20000; // delay between actions (ms)
```

## Notes
- Works only with Facebook's English interface (matches `Unblock` / `Confirm` labels).
- Once unblocked, a user cannot be re-blocked for 48 hours (Facebook rule).
- Facebook may change its page layout at any time, which can break the script.

## Disclaimer
This project is not affiliated with Meta. Automated actions may violate Facebook's
Terms of Service. Use at your own risk on your own account.
