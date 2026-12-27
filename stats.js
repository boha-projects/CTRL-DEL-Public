(() =>
{
    const id = "G-2J9VY5GWPF";
    const host = "ctrldel.boha.be";
    const key = "boha-site-stats-v1";
    const en = document.documentElement.lang === "en";
    const canonical = document.querySelector('link[rel="canonical"]').href;

    if (location.hostname !== host || location.protocol !== "https:" ||
        new URL(canonical).pathname !== location.pathname.replace(/\/index\.html$/, "/"))
    {
        return;
    }

    let saved;
    try
    {
        saved = JSON.parse(localStorage.getItem(key));
    }
    catch
    {
        return;
    }

    const consent = saved?.until > Date.now() ? saved.allow : undefined;
    const restricted = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
    const settings = document.createElement("button");
    settings.type = "button";
    settings.className = "stats-settings";
    settings.textContent = en ? "Cookie settings" : "Cookiekeuze";
    document.querySelector("footer").append(settings);

    const panel = document.createElement("section");
    panel.className = "stats";
    panel.id = "site-stats";
    panel.setAttribute("aria-labelledby", "stats-title");
    panel.hidden = consent !== undefined || restricted;
    settings.setAttribute("aria-controls", panel.id);

    const title = document.createElement("strong");
    title.id = "stats-title";
    title.textContent = en ? "Allow website statistics?" : "Websitestatistieken toestaan?";
    const explanation = document.createElement("p");
    explanation.textContent = en
        ? "With your permission, Google Analytics uses cookies to count page views and Windows download clicks. No ads or app data. "
        : "Met je toestemming meet Google Analytics via cookies paginabezoeken en klikken op de Windows-download. Geen reclame of appgegevens. ";
    const privacy = document.createElement("a");
    privacy.href = (en ? "privacy-en.html" : "privacy.html") + "#webstats";
    privacy.textContent = en ? "Details" : "Meer uitleg";
    explanation.append(privacy);
    const status = document.createElement("p");
    status.textContent = restricted
        ? (en ? "Off by browser request." : "Uit op verzoek van je browser.")
        : consent === true ? (en ? "Currently on" : "Momenteel aan") : (en ? "Currently off" : "Momenteel uit");
    status.hidden = !panel.hidden;
    panel.append(title, explanation, status);
    settings.onclick = () =>
    {
        panel.hidden = false;
        status.hidden = false;
        panel.querySelector("button").focus();
    };

    function clearCookies()
    {
        for (const name of ["_ga", "_ga_" + id.slice(2)])
        {
            document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";
        }
    }

    function choose(allow)
    {
        if (!allow)
        {
            window["ga-disable-" + id] = true;
            clearCookies();
        }

        try
        {
            localStorage.setItem(key, JSON.stringify({allow, until: Date.now() + 90 * 86400000}));
        }
        catch
        {
            panel.hidden = true;
            return;
        }
        panel.hidden = true;
        if (allow || consent === true)
        {
            location.reload();
        }
    }

    for (const allow of restricted ? [false] : [false, true])
    {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = allow ? (en ? "Allow" : "Toestaan") : (en ? "Decline" : "Weigeren");
        button.onclick = () => choose(allow);
        panel.append(button);
    }
    document.body.append(panel);
    window.addEventListener("storage", event =>
    {
        if (event.key === key || event.key === null)
        {
            window["ga-disable-" + id] = true;
            location.reload();
        }
    });

    if (consent !== true || restricted)
    {
        if (saved?.allow === true) clearCookies();
        return;
    }

    window.dataLayer = window.dataLayer || [];
    function gtag()
    {
        window.dataLayer.push(arguments);
    }
    gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
    });
    gtag("js", new Date());
    gtag("config", id, {
        cookie_domain: "none",
        cookie_expires: 90 * 86400,
        cookie_update: false,
        page_location: canonical,
        page_referrer: "",
        allow_google_signals: false,
        allow_ad_personalization_signals: false
    });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(script);
    document.querySelector('a[href$="/CTRL-DEL-Setup.exe"]')?.addEventListener("click", () =>
    {
        gtag("event", "installer_click", {send_to: id, site_language: en ? "en" : "nl"});
    });
})();
