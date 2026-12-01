export function StudentCard({nev, osztaly, kedvenNyelv, felhasznalonev}){
    return(
        <div className="studentcard">
            <h2>{nev}</h2>
            <p>Osztály: {osztaly}</p>
            <p>Kedvenc nyelv: {kedvenNyelv}</p>
            <p>Github: {felhasznalonev}</p>
            <hr />
        </div>
    );
}