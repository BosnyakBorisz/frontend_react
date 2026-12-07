import { ControlPanel } from "./ControlPanel.jsx"
import { ModificationPanel } from "./ModificationPanel.jsx"
export function Admin({ isAdmin }) {
    return (
        <>
            {isAdmin ? (
                <>
                    <ControlPanel />
                    <ModificationPanel />
                </>
            ) : (
                <p>Nincs jogosultságod!</p>
            )}
        </>
    )
}
