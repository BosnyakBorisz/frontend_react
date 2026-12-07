export function UserStatus({ status }) {
    let kiiras;
    if (status) {
        kiiras = "online";
    } else { kiiras = "offline" }
    return (
        <>
            <p>{kiiras}</p>
        </>
    )
}
