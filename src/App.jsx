
import { useState } from "react";
import "./App.css";

function App() {
    const [display, setDisplay] = useState("0");

    function click(value) {
        if (value === "AC") {
            setDisplay("0");
        } else if (value === "DEL") {
            setDisplay(
                display.length === 1 || display === "Error"
                    ? "0"
                    : display.slice(0, -1)
            );
        } else if (value === "=") {
            try {
                const result = Function(
                    `"use strict"; return (${display})`
                )();

                setDisplay(
                    Number.isFinite(result)
                        ? String(Number(result.toPrecision(12)))
                        : "Error"
                );
            } catch {
                setDisplay("Error");
            }
        } else {
            setDisplay(display === "0" ? value : display + value);
        }
    }

    const buttons = [
        "AC", "DEL", "/", "*",
        "7", "8", "9", "-",
        "4", "5", "6", "+",
        "1", "2", "3", "=",
        "0", "."
    ];

    return (
        <div className="page">
            <div className="calculator">

                <h1>Basic Calculator</h1>

                <div className="display">
                    {display}
                </div>

                <div className="buttons">
                    {buttons.map((btn) => (
                        <button
                            key={btn}
                            className={
                                btn === "="
                                    ? "equal"
                                    : btn === "0"
                                    ? "zero"
                                    : ["AC", "DEL", "/", "*", "-", "+"].includes(btn)
                                    ? "special"
                                    : ""
                            }
                            onClick={() => click(btn)}
                        >
                            {btn}
                        </button>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default App;
