# Modern Konstrukt

Statikus weboldal (GitHub Pages), keretrendszer nélkül.

- `index.html`: az oldal (előre kirajzolt HTML, JSON-LD strukturált adattal és megosztási meta-címkékkel)
- `llms.txt`, `robots.txt`, `sitemap.xml`, `404.html`: SEO/AEO fájlok (AI-keresők, képes sitemap, hibaoldal)
- `assets/app.js`: űrlap és folyamat-interakciók
- `assets/lead.js`: ajánlatkérések küldése (FormSubmit, modern.konstrukt@gmail.com)
- `assets/consent.js`: süti-hozzájárulás; a GoatCounter statisztika csak elfogadás után tölt be
- `assets/og-image.jpg`: megosztási kép (1200×630)
- `assets/fonts/`: a betűtípus (Inter Tight) saját tárhelyről töltődik, külső betűtípus-szolgáltatás nélkül
- Képek: a fekete-fehér nézetet CSS készíti a színes képből (`…-szines.webp`); a `-480` és `-800` végű fájlok a kisebb kijelzőkre szánt változatok
- Biztonság: a megengedett külső címeket minden HTML-oldal elején a `Content-Security-Policy` sorolja fel; új külső szolgáltatást ott is engedélyezni kell. A szkriptek módosításakor a `?v=` verziószámot is emelni kell
- `csaladi-haz-epites-baja.html`, `haz-bovites-tetoter-beepites-baja.html`, `haz-felujitas-baja.html`, `garazs-kisebb-epulet-epites-baja.html`: szolgáltatás-oldalak, közös stílusuk az `assets/oldal.css`. A fejléc, az űrlap és a lábléc megegyezik a főoldaléval: ha ott változik, itt is át kell vezetni
