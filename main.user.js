// ==UserScript==
// @name         Unbrave Search
// @namespace    dumbovita
// @homepage     https://github.com/dumbovita/unbrave-search
// @author       dumbovita
// @version      14
// @description  Reduces referrer sharing in Brave Search and hides AI and promos
// @match        https://search.brave.com/*
// @grant        none
// @run-at       document-start
// @noframes
// ==/UserScript==

(() => {
    "use strict";

    function applyPrivacyDefaults() {
        const setupKey = "unbrave-search.privacyDefaultsApplied";
        try {
            if (localStorage.getItem(setupKey) === "1") return;

            localStorage.setItem("app.usageMetricsOptOut", "true");
            if (!/(?:^|;\s*)summarizer=/.test(document.cookie)) {
                document.cookie =
                    "summarizer=0; Path=/; Max-Age=31536000; Secure; SameSite=Lax";
            }
            localStorage.setItem(setupKey, "1");
        } catch {
            // Storage is optional.
        }
    }

    function limitReferrers() {
        const policy = document.head?.querySelector(
            'meta[name="referrer"][content="strict-origin-when-cross-origin"]',
        );
        // Brave's redirect fallback still needs its same-origin referrer.
        if (policy) policy.content = "same-origin";
    }

    if (document.readyState === "loading") {
        document.addEventListener("readystatechange", limitReferrers, { once: true });
    } else {
        limitReferrers();
    }

    if (/^\/go\/v1(?:\/|$)/.test(location.pathname)) return;

    if (["/", "/search", "/settings"].includes(location.pathname))
        applyPrivacyDefaults();

    document.addEventListener(
        "toggle",
        (event) => {
            const dialog = event.target;
            if (
                dialog instanceof HTMLDialogElement &&
                dialog.open &&
                dialog.querySelector(".promo-content")
            )
                dialog.close();
        },
        true,
    );

    const style = document.createElement("style");
    style.textContent = `
        :root {
            --main-font: system-ui, sans-serif !important;
        }

        #submit-llm-button,
        #llm-snippet,
        .chatllm-content,
        .chatllm-disclaimer,
        .tab-item a:is([href="/ask"], [href^="/ask?"], [href^="/ask/"], [href^="/ask#"]),
        .followups-wrapper,
        #chatllm-actions,
        .llm-output,
        .llm-output-complete,
        .download-cta,
        .premium-cta {
            display: none !important;
        }

        dialog:not(:modal):has(.promo-content) {
            display: none !important;
        }

        #ai-features-button {
            visibility: hidden !important;
        }`;

    if (document.head) {
        document.head.append(style);
    } else {
        new MutationObserver((_, observer) => {
            if (!document.head) return;
            observer.disconnect();
            document.head.append(style);
        }).observe(document, { childList: true, subtree: true });
    }
})();
