import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import StudentCard from "./StudentCard";
import CustomButton from "./CustomButton";
import ProductCard from "./ProductCard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Homework</h1>

      <div className="card">
        <h3
          style={{
            fontFamily: "sans-serif",
            fontSize: "28px",
            color: "lightblue",
          }}
        >
          Lista e nxenesve
        </h3>
        <div
          className="card-container"
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            gap: "3",
            paddingTop: "20px",
          }}
        >
          <StudentCard name="Arta" age="12" subject="Matematike"></StudentCard>
          <StudentCard name="Dion" age="11" subject="Programim"></StudentCard>
          <StudentCard name="Luan" age="13" subject="Anglisht"></StudentCard>
        </div>
      </div>

      <div
        className="button-div"
        style={{
          padding: "50px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          gap: "3",
        }}
      >
        <CustomButton text="Kliko ketu!" type="primary"></CustomButton>
        <CustomButton text="Regjistrohu!" type="secondary"></CustomButton>
        <CustomButton text="Shiko me shume!" type="tertiary"></CustomButton>
      </div>

      <div
        className="product-card"
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
          // margin: "0 15px",
        }}
      >
        <ProductCard
          title="Laptop"
          price="799 euro"
          description="Laptop per programim dhe mesim"
          availability="eshte"
        ></ProductCard>

        <ProductCard
          title="Mouse"
          price="15 euro"
          description="Mouse wireless per kompjuter"
          availability="eshte"
        ></ProductCard>

        <ProductCard
          title="Keyboard"
          price="35 euro"
          description="Tastiere mekanike per kodim"
          availability="eshte"
        ></ProductCard>
      </div>
    </>
  );
}

export default App;
