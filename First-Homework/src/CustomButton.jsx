function CustomButton(props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <button
        style={{
          width: "100px",
          height: "60px",
          backgroundColor: "lightgreen",
          color: "black",
          border: "none",
          borderRadius: "5px",
          margin: "auto",
          cursor: "pointer",
          fontSize: "15px",
          fontWeight: "600",
        }}
      >
        {props.text}
      </button>
      <span style={{ fontWeight: "bold" }}>Tipi i butonit: {props.type}</span>
    </div>
  );
}

export default CustomButton;
