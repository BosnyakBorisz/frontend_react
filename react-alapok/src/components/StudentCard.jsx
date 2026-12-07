export function StudentCard({ name, github }) {
    return (
        <>
            {github && `Github: ${name}`}    
            {!github && `Nincs github`}        
        </>
    )
}
