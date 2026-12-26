import { useSyncExternalStore } from "react";



let score = 0;
let emit = null

function updaterFunction(notify) {
    window.addEventListener("resize", notify);
    // emit = notify();

    return () => {
        window.removeEventListener("resize", notify);
    }
}

function value() {
    return window.innerWidth;
}

function Score () {
    const updatedScore = useSyncExternalStore(updaterFunction, value)

    return (
        <div>
            <h1>Score: {updatedScore}</h1>
        </div>
    )
}

export default function UseSyncExternalExample() {
    const hnadleIncrease = () => {
        score++;
        console.log(score);
    }
    return (
        <div>
            <Score />
            <button onClick={hnadleIncrease}>Increase</button>
        </div>
    )
}