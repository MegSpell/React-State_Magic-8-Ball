
import React from "react";
import EightBall from "./components/EightBall";
import answers from "./data/answers";

export default function App() {
  return (
    <main style={{
      minHeight: "100svh",
      display: "grid",
      placeItems: "center",
      background: "#0f0f11",
      color: "white",
      padding: 24
    }}>
      <section style={{ textAlign: "center", display: "grid", gap: 16 }}>
        <h1 style={{ margin: 0 }}>Magic Eight Ball</h1>
        <p style={{ opacity: 0.8, marginTop: -8 }}>Click the ball for an answer</p>
        <EightBall answers={answers} />
      </section>
    </main>
  );
}
