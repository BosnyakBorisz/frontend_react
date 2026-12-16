import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { StudentList } from './components/StudentList'
import { ProjectList } from './components/ProjectList'
import { Statistics } from './components/Statistics'

//adatok
import { students } from './data/students'
import { projects } from './data/projects'

import './App.css'

function App() {
  return (
    <>
      <Header />

      <main>
        <StudentList students={students} />
        <ProjectList projects={projects} />
        <Statistics students={students} projects={projects}/>
      </main>

      <Footer />
    </>
  );
}

export default App