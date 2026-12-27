# CTRL + DEL · Windows x64

[Nederlands](https://ctrldel.boha.be/?lang=nl) · [English](https://ctrldel.boha.be/en.html) · [Download & SHA-256](https://ctrldel.boha.be/download.html) · [Releases](https://github.com/boha-projects/CTRL-DEL-Public/releases)

This repository serves the bilingual GitHub Pages site and public Windows release assets. The Windows application source is private.

## Publiceren

- Werk de Nederlandse en Engelse pagina samen bij. Behoud de ankers voor de taalwissel. Nieuwe pagina’s krijgen een eigen canonical, wederkerige NL/EN-links, x-default en een plek in [sitemap.xml](sitemap.xml).
- Publiceer uitsluitend goedgekeurde installers via Releases. Controleer bestandsnaam, omvang, handtekeningstatus, vereisten en SHA-256 tegen het bestand op GitHub.
- Werk [download.html](download.html) en [download-en.html](download-en.html) samen bij. Pas ook de JSON-LD, de links naar de versie en het controlebestand aan. Voeg bovenaan de tijdlijn een artikel toe met de wijzigingen. Gebruik een vaste versie zodat de getoonde hash bij de download blijft horen.
- Controleer de downloads, beperkingen bij de bronnen en de privacyteksten na publicatie. Bewaar geen toegangssleutels in deze publieke repository.

## Metingen

Bekijk de teller per GitHub-release in PowerShell. Dit telt bestandsdownloads, geen unieke bezoekers, installaties of appgebruik. Alleen de beheerder die deze opdracht uitvoert maakt hier een API-verbinding.

```powershell
$releases = Invoke-RestMethod 'https://api.github.com/repos/boha-projects/CTRL-DEL-Public/releases?per_page=100'
foreach ($release in $releases)
{
    foreach ($asset in $release.assets)
    {
        if ($asset.name -eq 'CTRL-DEL-Setup.exe')
        {
            [PSCustomObject]@{ Version = $release.tag_name; Downloads = $asset.download_count }
        }
    }
}
```

[Google Search Console](https://search.google.com/search-console) · [Bing Webmaster Tools](https://www.bing.com/webmasters/) · [Sitemap](https://ctrldel.boha.be/sitemap.xml)

Gebruik voor de verificatie alleen de website https://ctrldel.boha.be/ en het bijbehorende beheerdersaccount. Google Analytics wordt alleen na toestemming op de website geladen. Laat verbeterde meting uit. installer_click telt een klik en geen bevestigde installatie.
