(() =>
{
    const key = "ctrl-del-language";
    const current = document.documentElement.lang.split("-")[0];
    const url = new URL(location.href);
    const explicit = url.searchParams.get("lang");
    const sameSite = document.referrer.startsWith(location.origin + "/");
    let stored;

    try
    {
        stored = localStorage.getItem(key);

        if (explicit === current)
        {
            localStorage.setItem(key, current);
            url.searchParams.delete("lang");
            history.replaceState(null, "", url);
        }
    }
    catch
    {
        // The URL still expresses the choice when storage is disabled.
    }

    const languages = navigator.languages?.length ? navigator.languages : [navigator.language || "nl"];
    const preferred = languages.map(code => code.toLowerCase().split("-")[0])
        .find(code => code === "nl" || code === "en") || "en";

    // Only the general entry point selects a language. Respect specific page links.
    if (location.pathname === "/" && !location.hash && current === "nl" && !sameSite && explicit !== current && (stored || preferred) === "en")
    {
        const target = new URL(document.querySelector('link[hreflang="en"]').href);
        target.search = location.search;
        target.hash = location.hash;
        location.replace(target.pathname + target.search + target.hash);
        return;
    }

    document.addEventListener("DOMContentLoaded", () =>
    {
        function updateLinks()
        {
            for (const link of document.querySelectorAll(".langs a"))
            {
                const target = new URL(link.href);
                target.searchParams.set("lang", link.lang);
                target.hash = location.hash;
                link.href = target.href;
            }
        }

        updateLinks();
        window.addEventListener("hashchange", updateLinks);
    });
})();
