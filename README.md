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

## Gidsen onderhouden

[Gidsen](https://ctrldel.boha.be/gidsen.html) · [Guides](https://ctrldel.boha.be/guides.html) · [Vertrouwen](https://ctrldel.boha.be/vertrouwen.html) · [Trust centre](https://ctrldel.boha.be/trust.html)

Bij een gewijzigde verwijderroute controleer je de officiële bron, beide taalversies, voorwaarden en termijnen. Werk de zichtbare controledatum en dateModified bij. Houd de dienstnaam en alternatieve zoektermen in beide indexen gelijk. Geef diensten met onzekere stappen geen verzonnen bevestigingstermijn. De pagina’s in de gidsenbibliotheek laden geen Google Analytics. Bij nieuwe inhoud werk je ook [llms.txt](llms.txt) en [sitemap.xml](sitemap.xml) bij. Wijzig lastmod alleen voor inhoudelijke updates.

De downloadpagina toont een gedateerde stand van GitHub. De bezoeker kan actuele gegevens opvragen. De teller telt gepubliceerde assets met exact de naam CTRL-DEL-Setup.exe inclusief pre-releases. Bij het verwijderen of vervangen van een asset kan de teller dalen. Noteer bij een release de oude stand voor je een bestand vervangt. Installeer geen telcode in de app.

### IndexNow na een publicatie

Draai dit alleen na een succesvolle Pages-uitrol voor daadwerkelijk gewijzigde adressen. Vul de lijst met gewijzigde paden aan. Het verificatiebestand is openbaar. Deze opdracht draait lokaal, zonder Actions of scripts bij bezoekers.

```powershell
$site = 'https://ctrldel.boha.be'
$changed = @('/', '/gidsen.html', '/guides.html')
$submission = @{
    host = 'ctrldel.boha.be'
    key = 'a85f9f03dea4727fb51e6012eaaaf314'
    urlList = @($changed | ForEach-Object { "$site$_" })
}
Invoke-RestMethod -Uri 'https://api.indexnow.org/indexnow' -Method Post -ContentType 'application/json' -Body ($submission | ConvertTo-Json)
```

## Voor redacties en softwarecatalogi

**Nederlands** — CTRL + DEL is een gratis Windows-app van BOHA Studio uit België. De app zoekt op je eigen pc naar aanwijzingen voor oude accounts. Je bekijkt het bewijs en kiest zelf wat je wilt behouden, aanpassen of sluiten. De gratis online gidsen zijn ook zonder installatie te gebruiken.

**English** — CTRL + DEL is a free Windows app by BOHA Studio in Belgium. It looks for clues to old accounts on your PC. Review the evidence and decide what to keep, update or close. The online guides are also available without installing the app.

[Official logo](https://ctrldel.boha.be/CtrlDel.webp) · [Website](https://ctrldel.boha.be/en.html) · [Windows requirements and signature status](https://ctrldel.boha.be/download-en.html) · [Source availability](https://ctrldel.boha.be/sources.html) · [Contact](mailto:dev@boha.be)
