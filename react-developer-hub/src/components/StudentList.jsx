import StudentCard from "./StudentCard";

export function StudentList({ students }) {
    return (
        <section id="students" className="container my-4">
            <h2 className="mb-3">Tanulók</h2>

            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                {students.map((student) => (
                    <StudentCard
                        key={student.id}
                        name={student.name}
                        className={student.className}
                        age={student.age}
                        image={student.image}
                        github={student.github}
                        skills={student.skills}
                        active={student.active}
                    />
                ))}
            </div>
        </section>
    );
}