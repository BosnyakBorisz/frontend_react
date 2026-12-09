import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { StudentCard } from "./components/StudentCard";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />
      <main className="container py-5 flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-dark m-0">Tanulók</h2>
        </div>
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <StudentCard
              name="Kiss Gábor"
              className="10.A"
              language="JavaScript"
              projectFinished={true}
              github="kissG"
              score={92}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <StudentCard
              name="Nagy Anna"
              className="12.A"
              language="Python"
              projectFinished={false}
              github="annanagy"
              score={68}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <StudentCard
              name="Kiss Zoltán"
              className="10.B"
              language="C#"
              projectFinished={true}
              github=""
              score={47}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
