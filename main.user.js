// ==UserScript==
// @name         Unbrave Search
// @namespace    dumbovita
// @homepage     https://github.com/dumbovita/unbrave-search
// @author       dumbovita
// @version      15
// @description  Reduces referrer sharing in Brave Search and hides AI and promos
// @match        https://search.brave.com/*
// @match        https://noai.search.brave.com/*
// @match        https://safe.search.brave.com/*
// @match        https://school.search.brave.com/*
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
            const aiAvailable = !["noai.search.brave.com", "school.search.brave.com"].includes(
                location.hostname,
            );
            if (aiAvailable && !/(?:^|;\s*)summarizer=/.test(document.cookie)) {
                document.cookie =
                    "summarizer=0; Path=/; Max-Age=31536000; Secure; SameSite=Lax";
            }
            localStorage.setItem(setupKey, "1");
        } catch {
            // Storage is optional.
        }
    }

    function withHead(configure) {
        if (document.head) {
            configure(document.head);
            return;
        }
        new MutationObserver((_, observer) => {
            if (!document.head) return;
            observer.disconnect();
            configure(document.head);
        }).observe(document, { childList: true, subtree: true });
    }

    withHead((head) => {
        function limitReferrers() {
            for (const policy of head.querySelectorAll(
                'meta[name="referrer"][content="strict-origin-when-cross-origin"]',
            )) {
                policy.content = "same-origin";
            }
        }

        // Brave can replace its referrer policy when it initializes the page.
        new MutationObserver(limitReferrers).observe(head, {
            childList: true,
            subtree: true,
            attributeFilter: ["content"],
        });
        limitReferrers();
    });

    if (/^\/go\/v1(?:\/|$)/.test(location.pathname)) return;

    if (["/", "/default", "/search", "/settings"].includes(location.pathname))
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

    withHead((head) => head.append(style));
})();
