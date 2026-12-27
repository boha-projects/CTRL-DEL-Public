(() =>
{
    const button = document.getElementById("refresh-count");
    const result = document.getElementById("download-count");
    const info = document.getElementById("count-status");
    const en = document.documentElement.lang === "en";
    const format = new Intl.NumberFormat(en ? "en-GB" : "nl-BE");
    const endpoint = "https://api.github.com/repos/boha-projects/CTRL-DEL-Public/releases";
    const current = document.querySelector('a[href$="/CTRL-DEL-Setup.exe"]').href;

    button.hidden = false;
    button.addEventListener("click", async () =>
    {
        button.disabled = true;
        info.textContent = en ? "Checking GitHub…" : "GitHub raadplegen…";
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15000);
        try
        {
            const counts = new Map();
            let currentAsset;
            for (let page = 1; ; page++)
            {
                const response = await fetch(endpoint + "?per_page=100&page=" + page, {
                    credentials: "omit",
                    referrerPolicy: "no-referrer",
                    cache: "no-store",
                    signal: controller.signal
                });

                if (!response.ok)
                {
                    throw new Error();
                }

                const releases = await response.json();
                if (!Array.isArray(releases))
                {
                    throw new Error();
                }

                for (const release of releases)
                {
                    if (release.draft)
                    {
                        continue;
                    }

                    for (const file of release.assets)
                    {
                        if (file.name !== "CTRL-DEL-Setup.exe" || file.state !== "uploaded")
                        {
                            continue;
                        }
                        if (!Number.isSafeInteger(file.id) || !Number.isSafeInteger(file.download_count) || file.download_count < 0)
                        {
                            throw new Error();
                        }

                        counts.set(file.id, file.download_count);
                        if (file.browser_download_url === current)
                        {
                            currentAsset = file.id;
                        }
                    }
                }

                if (releases.length < 100)
                {
                    break;
                }
            }

            if (!counts.has(currentAsset))
            {
                throw new Error();
            }

            const total = Array.from(counts.values()).reduce((sum, count) => sum + count, 0);
            result.textContent = format.format(total);
            info.textContent = (en ? "This version: " : "Deze versie: ") +
                format.format(counts.get(currentAsset)) + " · " +
                new Date().toLocaleString(en ? "en-GB" : "nl-BE");
        }
        catch
        {
            info.textContent = en
                ? "GitHub could not refresh the count. The previous figure is still shown."
                : "Vernieuwen via GitHub is niet gelukt. Je ziet nog de vorige stand.";
        }
        finally
        {
            clearTimeout(timer);
            button.disabled = false;
        }
    });
})();
