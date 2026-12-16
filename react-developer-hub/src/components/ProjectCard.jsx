export function ProjectCard({ title, technology, completed }) {
    return (
        <div className="col">
            <div className={`card ${completed ? "border-success" : "border-warning"}`}>
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>

                    <p>Technológia: {technology}</p>

                    <p>
                        Állapot: {completed ? "Elkészült" : "Folyamatban"}
                    </p>
                </div>
            </div>
        </div>
    );
}

