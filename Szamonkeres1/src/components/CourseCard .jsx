export function CourseCard({tantargy, oktato, oraszam}){
    return(
        <div className="coursecard">
            <p>{tantargy}</p>
            <p>Oktató: {oktato}</p>
            <p>{oraszam} óra</p>
        </div>
    );
}