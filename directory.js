(() =>
{
    const box = document.getElementById("lookup");
    const count = document.getElementById("matches");
    const groups = document.querySelectorAll("[data-group]");

    function filter()
    {
        const query = box.value.toLowerCase().replace(/[^a-z0-9]/g, "");
        let total = 0;

        for (const group of groups)
        {
            let hits = 0;
            for (const link of group.querySelectorAll(".entry"))
            {
                link.hidden = !link.dataset.terms.includes(query);
                if (!link.hidden)
                {
                    hits++;
                }
            }

            group.hidden = hits === 0;
            total += hits;
        }

        count.textContent = document.documentElement.lang === "en"
            ? total + (total === 1 ? " result" : " results")
            : total + (total === 1 ? " resultaat" : " resultaten");
    }

    box.parentElement.hidden = false;
    box.addEventListener("input", filter);
    filter();
})();
