# TOM Coach

Lokale studie-app voor het TOM-tentamen: 20 vragen, rode slidetekst, adaptief leerpad en een Gemini-coach.

## Starten

```powershell
npm start
```

Open daarna http://localhost:3001. Gebruik steeds dezelfde URL: voortgang staat in `localStorage` en is per adres apart.

Voor ontwikkelen (hot reload): `npm run dev` en open http://localhost:5173.

## Gemini-coach aanzetten

1. Kopieer `.env.example` naar `.env`.
2. Vul `GEMINI_API_KEY=` in (key via https://aistudio.google.com/apikey).
3. Herstart de server.

Zonder key werkt alles, maar kijkt een offline nakijker na op kernwoorden. Feedback, het ezelsbruggetje en "jouw antwoord als 10" zijn dan simpeler.

## Data opnieuw extraheren

```powershell
python extract_data.py
```

Leest `TOM antwoordenblad — 20 tentamenvragen.md` en alle `.pptx` in deze map en schrijft `data/study_data.json`. Rode tekst wordt herkend op tint (rood, niet oranje), inclusief themakleuren. De Nederlandse uitleg per vraag staat in `data/explanations_nl.json`.

## Sneltoetsen

- `Ctrl/Cmd + Enter`: verder van uitleg naar antwoord, en inleveren
- `N`: volgende vraag (na nakijken)

## Leerpad

- Fase 1: nieuwe vraag → korte uitleg, kort antwoord en rode termen → zelf beantwoorden.
- Fase 2: blurten (typen of inspreken), daarna nakijken.
- Fase 3: score < 6 komt na 2 andere vragen terug met extra uitleg; 6–8 komt na 15 min terug; een eerste 8+ na 20 min.
- Tentamenklaar = twee keer achter elkaar een 8 of hoger. Daarna komt de vraag alleen nog in het proeftentamen en de ochtendronde.
- Ochtendronde: na het opstaan krijg je eerst je 5 zwakste vragen.

## Dagplan

De balk bovenaan plant op de klok: leren, herhalen, proeftentamen, slapen, ochtendronde, tentamen. Tentamentijd, bedtijd en opstaan stel je in via Settings.

- Tempo: de app meet hoe lang je over elke vraag doet (mediaan van je laatste 8, met een maximum van 15 min per vraag) en rekent daarmee. Tot je een paar vragen hebt gedaan geldt 6 min per nieuwe en 3 min per herhaling.
- Herhalingen worden meegeteld (een nieuwe vraag kost gemiddeld nog 1,5 extra ronde), plus 10 min pauze per uur.
- Red je het niet voor je bedtijd, dan zegt de app hoeveel minuten je tekort komt en wat je kunt schrappen.
