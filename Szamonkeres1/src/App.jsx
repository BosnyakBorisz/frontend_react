import './App.css'
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { StudentCard } from "./components/StudentCard";
import { CourseCard } from "./components/CourseCard ";

function App() {
  return (
    <>
      <Header />
      <div className="student-list">
        <StudentCard nev="Kiss Péter" osztaly="13.A" kedvenNyelv="Javascript" felhasznalonev="kissp" />
        <StudentCard nev="Nagy Anna" osztaly="13.B" kedvenNyelv="C#" felhasznalonev="nagyanna" />
        <StudentCard nev="Kovács Péter" osztaly="10.A" kedvenNyelv="Javascript" felhasznalonev="kvcsp" />
        <StudentCard nev="Horváth László" osztaly="12.C" kedvenNyelv="Python" felhasznalonev="laszlohorvath" />
      </div>
      <CourseCard tantargy="Irodalom" oktato="Nagy Sándor" oraszam={32}/>
      <CourseCard tantargy="Matematika" oktato="Gipsz Jakab" oraszam={48}/>
      <Footer />
    </>
  );
}

export default App
