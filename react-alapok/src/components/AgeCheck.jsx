export function AgeCheck({ age }) {
    return (
        <>
            <p>Belépés {age >= 18 ? 'engedélyezve' : 'megtagadva'}</p>            
        </>
    )
}
