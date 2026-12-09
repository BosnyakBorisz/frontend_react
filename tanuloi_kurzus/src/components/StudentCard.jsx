import { GradeResult } from "./GradeResult";

export function StudentCard(props) {
  return (
    <article className="card h-100 shadow-sm">
      <div className="card-body">
        <h2 className="card-title h5">{props.name || "Név nincs megadva"}</h2>
        <p className="card-text">Osztály: {props.className || "Nincs megadva"}</p>
        <p className="card-text">Programozási nyelv: {props.language || "Nincs megadva"}</p>
        <p className="card-text">Projekt {props.projectFinished ? "kész" : "folyamatban"}</p>
        {props.github ? (<p className="card-text">GitHub: <a href={`https://github.com/${props.github}`}>{props.github}</a></p>
      ) : (
        <p className="card-text">Nincs GitHub profil</p>)}
        <GradeResult score={props.score} />
      </div>
    </article>
  );
}
