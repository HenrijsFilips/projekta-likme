# Projekta Likme — Klikšķināmais prototips (Electron)

Šis ir interaktīvs prototips lietojamības testēšanai. Tas atbalsta visus trīs definētos testēšanas scenārijus.

## Sistēmas prasības
- Node.js 16+ (ieteicams 18 vai 20)
- npm

## Palaišana

```bash
cd prototips_electron
npm install
npm start
```

Pirmā palaišana ielādēs Electron (~150 MB). Pēc tam atvērsies darbvirsmas logs ar prototipa sākuma ekrānu.

## Atbalstītie scenāriji

1. **Scenārijs 1 — Pirmā prasību kārta:** spēlētājs sāk spēli → izlasa prasību → piešķir MoSCoW kategoriju → sadala budžetu → apstiprina kārtu → redz rezultātu.
2. **Scenārijs 2 — Iestatījumu pielāgošana:** spēlētājs atver iestatījumus → maina valodu → maina grūtības līmeni → saglabā izmaiņas.
3. **Scenārijs 3 — Sasniegumu apskate:** spēlētājs apskata savu statistiku un pozīciju rezultātu tabulā.

## Failu struktūra
```
prototips_electron/
├── package.json       # Electron konfigurācija
├── main.js            # Galvenais Electron process
└── src/
    ├── index.html     # Visi 7 ekrāni vienā lapā
    ├── styles.css     # Dizaina sistēma (sakrīt ar Figma artefaktiem)
    └── app.js         # Spēles loģika un navigācija
```

## Ātrās testēšanas piezīmes
- Iziet/atgriezties: **Esc**
- Apstiprināt kārtu: **Enter**
- Pilnekrāns: **F11**
- Tālummaiņa: **Ctrl + / Ctrl -**

## Autori
- Kristiāns Daniels Sipenieks (231RDB103)
- Henrijs Filips Verlis (231RDB066)
- Ernests Bačkovskis (231RDB108)
- Kaspars Skrinda (231CDB002)
