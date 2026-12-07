export function Login({ isLoggedIn }) {
    return (
        <>
            <h2>{isLoggedIn ? 'Üdvözlünk' : 'Kérlek jelenetkezz be!'}</h2>            
        </>
    )
}
