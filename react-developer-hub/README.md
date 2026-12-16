## 10. Hibás kód kijavítása:
A kód hibás, mert a Counter változó globálisan van megadva és ezért, ha több helyen hívjuk meg a komponenst akkor a Counter változó értéke mindegyik meghívásnál ugyanaz lesz. Továbbá a react stirct mód miatt kétszer renderrel, ezért ha egyszer is meghívjuk akkor az értéke 2 lesz nem 1.

#Javított kód:
function StudentCard({ index, name }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Sorszám: {index}</p>
    </div>
  );
}


## 11. Komponensfa elemzése
Rajzold le a saját komponensfádat, majd válaszolj:
App
|-Header
|   -Navigation
|-StudentList
|   -StudentCard
|       -SkillBadge
|-ProjectList
|   -ProjectCard
|-Statistics
|-Footer


1. Mi a gyökérkomponens?
Az App komponens a gyökérkomponens, amely összefogja az alkalmazás főbb részeit és továbbadja az adatokat.
2. Ki listázza a tanulókat?
A StudentList komponens listázza a tanulókat a students.map() metódus segítségével.
3. Ki jelenít meg egy tanulót?
A StudentCard komponens felelős egyetlen tanuló adatainak és kártyájának megjelenítéséért.
4. Miért külön komponens a SkillBadge?
Mert egy elkülönülő, kisméretű elem, amely minden tanuló minden egyes ismétlődik. Külön komponensként könnyen kezelhető.
5. Mely elemek újrahasznosíthatók?
A StudentCard, a SkillBadge és a ProjectCard komponensek többször is felhasználódnak eltérő props adatokkal, de a Header, Navigation, Statistics és Footer is bármikor beilleszthető más oldalakra.
6. Hogyan jutnak el a propok a StudentCardhoz?
Az App komponens beimportálja a students tömböt, majd props-ként átadja a StudentList komponensnek. A StudentList végig megy a tömbön, és minden egyes tanuló adatait egyedi props formájában átadja a megfelelő StudentCard példánynak.