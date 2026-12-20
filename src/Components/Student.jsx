function Student(props) {
    return(
        <div className="student-card" onClick = {props.onClick}>
            <h2>{props.name}</h2>
            <p>Gender : {props.gender}</p>
            <p>Standard : {props.standard}</p>
        </div>
    );
}

export default Student;