import { GradeResult } from "./GradeResult";

export function StudentCard(props) {
  return (
    <article className="student-card">
      <h2>{`🫪${props.name}` || "Név nincs megadva"}</h2>
      <p>Osztály: {props.className || "Nincs megadva"}</p>
      <p>Programozási nyelv: {props.language || "Nincs megadva"}</p>
      <p>Projekt {props.projectFinished ? "kész ✅" : "folyamatban 🔜"}</p>
      {props.github ? (<p>GitHub: <a href={`https://github.com/${props.github}`}>{props.github}</a></p>
      ) : (
        <p>Nincs GitHub profil</p>)}
      <GradeResult score={props.score} />
    </article>
  );
}
