import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { StudentCard } from "./components/StudentCard";

function App() {
  return (
    <>
      <Header />
      <main>
        <StudentCard
          name="Kiss Gábor"
          className="10.A"
          language="JavaScript"
          projectFinished={true}
          github="kissG"
          score={92}
        />
        <StudentCard
          name="Nagy Anna"
          className="12.A"
          language="Python"
          projectFinished={false}
          github="annanagy"
          score={68}
        />
        <StudentCard
          name="Kiss Zoltán"
          className="10.B"
          language="C#"
          projectFinished={true}
          github=""
          score={47}
        />
      </main>
      <Footer />
    </>
  )
}
export default App;