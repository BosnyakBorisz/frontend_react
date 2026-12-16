import {SkillBadge} from "./SkillBadge";
function StudentCard({ name, className, age, image, github, skills, active }) {
    return (
        <div className="col">
            <div className="card h-100">
                <img
                    src={image}
                    className="card-img-top"
                    alt={name}
                />

                <div className="card-body">
                    <h5 className="card-title">{name.toUpperCase()}</h5>

                    <p>Osztály: {className}</p>
                    <p>Életkor: {age}</p>
                    <p>Képességek száma: {skills.length}</p>

                    <p>
                        Státusz: {active ? "Aktív" : "Inaktív"}
                    </p>

                    {github ? (
                        <a
                            href={`https://github.com/${github}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub profil
                        </a>
                    ) : (
                        <p>Nincs GitHub profil</p>
                    )}

                    <div className="mt-2">
                        {skills.map((skill, index) => (
                            <SkillBadge key={index} skill={skill} />
                        ))}
                    </div>

                    {skills.length >= 3 && (
                        <p className="mt-2">
                            Sok képességgel rendelkezik.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default StudentCard;