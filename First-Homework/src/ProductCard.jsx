function ProductCard(props) {
  return (
    <div style={{ width: "100%" }}>
      <div
        className="container"
        style={{
          display: "flex",
          flexDirection: "column",
          border: "2px solid white",
          width: "90%",
          height: "150px",
          margin: "0 15px",
          alignContent: "center",
          justifyContent: "center",
          gap: "20px",
          fontWeight: "bold",
        }}
      >
        <span>{props.title}</span>
        <span>{props.price}</span>
        <span>{props.description}</span>
      </div>
      <span style={{ textAlign: "center" }}>
        Ky produkt {props.availability} ne dispozicion.
      </span>
    </div>
  );
}

export default ProductCard;
