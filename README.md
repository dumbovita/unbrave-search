# Unbrave Search

Reduces optional data sharing in [Brave Search](https://search.brave.com), hides AI and promos, and uses your system font.

## Install

Install the [userscript](https://raw.githubusercontent.com/dumbovita/unbrave-search/main/main.user.js) with one of these browser extensions.

| Browser extension | Browsers |
| --- | --- |
| [Violentmonkey](https://violentmonkey.github.io/get-it/) | Chromium, Firefox |
| [Tampermonkey](https://www.tampermonkey.net/) | Chromium, Firefox, Safari |
| [Greasemonkey](https://www.greasespot.net/) | Firefox |

On Chrome 138 or newer, enable **Allow User Scripts** in the script manager's extension details if Chrome requires it. [Chrome setup guide](https://developer.chrome.com/docs/extensions/reference/api/userScripts#enable_usage_of_the_userscripts_api)

## Privacy

- On first use, the script turns off **Anonymous usage metrics** and defaults **Answer with AI** to off if you have yet to set it. The AI preference takes effect on the next request. You can change either setting afterward. [Brave Search settings](https://search.brave.com/settings)
- Links open through Brave's native flow. The script updates Brave's default document policy so navigations to other sites omit the `Referer` header. Same-origin referrers stay available to Brave's redirect flow. [Brave result links](https://brave.com/blog/google-goto-anti-scraping/) · [Referrer policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy)
- The script sends no requests of its own. Brave still handles search queries, suggestions, and requests to open wrapped result links. Saved location, region, and Safe Search follow your Brave settings. [Privacy notice](https://search.brave.com/help/privacy-policy) · [Search cookies](https://search.brave.com/help/anonymous-cookies)
