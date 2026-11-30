import './App.css';

function Card({ nev, cim, ertekeles, ar, leiras }) {
  return (
    <div className="card">
      <h2>{nev}</h2>
      <p>{cim}</p>
      <p>{leiras}</p>
      <p>Értékelés: {ertekeles} / 5</p>
      <p>Ár: {ar} Ft</p>
    </div>
  );
}
function App() {
  return (
    <main>
      <h1>Termékek</h1>
      <Card
        nev="Vezeték nélküli fejhallgató"
        cim="Tiszta hangzás minden napra"
        ertekeles="4,8"
        ar="24 990"
        leiras="Kényelmes fejhallgató zenehallgatáshoz és hívásokhoz."
      />
      <Card
        nev="Rozsdamentes kulacs"
        cim="Hidratálás útközben"
        ertekeles="4,6"
        ar="6 990"
        leiras="Tartós, újratölthető kulacs mindennapi használatra."
      />
      <Card
        nev="Asztali LED-lámpa"
        cim="Állítható fény tanuláshoz"
        ertekeles="4,9"
        ar="11 990"
        leiras="Kompakt lámpa állítható fényerővel és színhőmérséklettel."
      />
    </main>
  );
}
export default App



/*function Student({ name, className, profession }) {
  return(
    <>
      <h2>{name}</h2>
      <h3>{className}</h3>
      <p>{profession}</p>
    </>
  );
}

function StudentList() {
  return(
    <>
      <Student name="Kovács Anna" className="student" profession="Szoftverfejlesztő és -tesztelő" />
      <Student name="Nagy Péter" className="student" profession="Rendszerüzemeltető" />
      <Student name="Szabó Eszter" className="student" profession="Webfejlesztő" />
    </>
  );
}

function App(){
  return(
    <>
      <StudentList />
    </>
  );
}
export default App*/



/*import { Header } from "./components/header";
import { ProfileCard } from "./components/header";
import { Footer } from "./components/footer";
import { StudentList } from "./components/studentList";

function App(){
  return(
    <>
      <Header />
      <ProfileCard />
      <StudentList />
      <Footer />
    </>
  );
}
export default App*/


/* function Header() {
  return (
    <header>
      <h1>Tanulói kurzuskatalógus</h1>
      <hr />
    </header>
  );
}

function StudentCard({ nev, szakma, kedvencNyelv }) {
  return (
    <div>
      <h3>{nev}</h3>
      <p>Szakma: {szakma}</p>
      <p>Kedvenc nyelv: {kedvencNyelv}</p>
    </div>
  );
}

function StudentList() {
  return (
    <main>
      <StudentCard 
        nev="Kovács Anna" 
        szakma="Szoftverfejlesztő és -tesztelő" 
        kedvencNyelv="JavaScript" 
      />
      <StudentCard 
        nev="Nagy Péter" 
        szakma="Rendszerüzemeltető" 
        kedvencNyelv="Python" 
      />
      <StudentCard 
        nev="Szabó Eszter" 
        szakma="Webfejlesztő" 
        kedvencNyelv="TypeScript" 
      />
    </main>
  );
}

function Footer() {
  return (
    <footer>
      <p>2026 Frontend</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <StudentList />
      <Footer />
    </>
  );
}

export default App; */



/* function Udvozlet(){
  return(
    <>
      <h1>Üdv React</h1>
      <p>Ez JavaScriptből került az oldalra</p>
    </>
  );
}  
  
export default Udvozlet */
  
  
/*function StudentCard() {
    return (
      <>
        <p>Bosnyák Borisz</p>
        <p>13. évfolyam</p>
        <p>C#</p>
        <p>Alvás</p>
      </>
    );
  }

  export default StudentCard;*/
