import {Navigation} from './Navigation'
export function Header() {
 return(
    <>
        <header className="container d-flex justify-content-center">
            <h1>React Developer Hub</h1>
        </header>
        <Navigation/>
    </>
 );
}