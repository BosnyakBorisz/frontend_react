import { UserStatus } from './components/UserStatus';
import { Student } from './components/Student';
import { Admin } from './components/AdminPanel.jsx';
import { AgeCheck } from './components/AgeCheck.jsx';
import { Login } from './components/Login.jsx';
import { StudentCard } from './components/StudentCard.jsx';

function App() {
  return (
    <>
      <UserStatus status={true} />

      <Student name="Kis Gábor" present={true}/>
      <Student name="Kis Gábor" present={false}/>

      <Admin isAdmin={false}/>

      <AgeCheck age={18}/>
      <AgeCheck age={17}/>

      <Login isLoggedIn={true}/>
      <Login isLoggedIn={false}/>

      <StudentCard name='aaa' github={false}/>
    </>
  )
}
export default App;