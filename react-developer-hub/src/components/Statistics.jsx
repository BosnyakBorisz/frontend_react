export function Statistics({ students, projects }) {
    const studentCount = students.length;

    const activeStudents = students.filter(
        (student) => student.active
    ).length;

    const projectCount = projects.length;

    const completedProjects = projects.filter(
        (project) => project.completed
    ).length;

    return (
        <section id="statistics" className="container my-4">
            <h2 className="mb-3">Statisztikák</h2>

            <div className="row text-center">
                <div className="col-md-3">
                    <div className="stat-box">
                        <h3>{studentCount}</h3>
                        <p>Tanulók száma</p>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="stat-box">
                        <h3>{activeStudents}</h3>
                        <p>Aktív tanulók</p>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="stat-box">
                        <h3>{projectCount}</h3>
                        <p>Projektek száma</p>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="stat-box">
                        <h3>{completedProjects}</h3>
                        <p>Befejezett projektek</p>
                    </div>
                </div>
            </div>
        </section>
    );
}