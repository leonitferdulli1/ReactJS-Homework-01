function StudentCard(props) {
  return (
    <div
      className="card"
      style={{
        width: "30%",
      }}
    >
      <div
        className="card-container"
        style={{
          border: "2px solid white",
          borderRadius: "8px",
          width: "100%",
          height: "18vh",
          display: "flex",
          flexDirection: "column",
          padding: "15px 0",
        }}
      >
        <span className="name">{props.name}</span>
        <br />
        <span className="age">{props.age}</span>
        <br />
        <span className="subject">{props.subject}</span>
      </div>
    </div>
  );
}

export default StudentCard;
