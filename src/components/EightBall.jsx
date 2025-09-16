import React, { useState } from "react";
import "./EightBall.css";

/**
 * EightBall
 * - Props: answers (array of { msg, color })
 * - State: current message & color, starts black with prompt
 * - Behavior: click to pick random answer; Reset to initial state
 */
export default function EightBall({ answers }) {
  const INIT = { msg: "Think of a Question", color: "black" };

  const [msg, setMsg] = useState(INIT.msg);
  const [color, setColor] = useState(INIT.color);

  function handleClick() {
    const idx = Math.floor(Math.random() * answers.length);
    const { msg, color } = answers[idx];
    setMsg(msg);
    setColor(color);
  }

  function handleKeyDown(evt) {
    if (evt.key === "Enter" || evt.key === " ") {
      evt.preventDefault();
      handleClick();
    }
  }

  function handleReset() {
    setMsg(INIT.msg);
    setColor(INIT.color);
  }

  return (
    <div className="eightball-wrapper">
      <div
        className="eightball"
        style={{ backgroundColor: color }}
        role="button"
        tabIndex={0}
        aria-label="Eight Ball"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <div className="eightball-msg">{msg}</div>
      </div>

      {/* simple control row */}
      <div className="eightball-controls">
        <button className="btn" onClick={handleReset} type="button" aria-label="Reset Eight Ball">
          Reset to try again!
        </button>
      </div>
    </div>
  );
}
