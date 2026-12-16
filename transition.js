/** Page Transition Script nur für moderne Browser sonst wird nicht verwendet */

(() => {
    const transitionKey = "mova-page-transition-target";
    const supportsNavigationTransitions =
        location.protocol !== "file:" &&
        "onpageswap" in window &&
        "onpagereveal" in window;

    if (supportsNavigationTransitions) {
        return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const transitionTarget = sessionStorage.getItem(transitionKey);
    sessionStorage.removeItem(transitionKey);

    if (transitionTarget === location.href && !reducedMotion.matches) {
        document.documentElement.classList.add("page-transition-enter");
    }

    document.addEventListener("click", (event) => {
        if (
            reducedMotion.matches ||
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            !(event.target instanceof Element)
        ) {
            return;
        }

        const link = event.target.closest("a[href]");
        if (
            !link ||
            link.hasAttribute("download") ||
            (link.target && link.target !== "_self")
        ) {
            return;
        }

        const destination = new URL(link.href, location.href);
        if (
            destination.origin !== location.origin ||
            destination.pathname === location.pathname
        ) {
            return;
        }

        event.preventDefault();
        sessionStorage.setItem(transitionKey, destination.href);
        document.documentElement.classList.add("page-transition-leave");
        window.setTimeout(() => location.assign(destination.href), 600);
    });
})();
