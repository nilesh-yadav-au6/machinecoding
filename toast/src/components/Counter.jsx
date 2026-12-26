import { useState, useEffect } from "react";

function Counter () {
    const [count, setCount] = useState(0);

    // const handleIncreaseCount = () => setCount(count + 1);
    // const handleDecreaseCount = () => setCount(count - 1);
    useEffect(() => {
        console.log("mount");
        const id = setInterval(() => {
            console.log("prein")
            setCount(prev => prev + 1)
        },[1000])

        return () => {
            console.log("clean up");
            clearInterval(id)
        }
    },[])

    return (
        <div>
            <h1>Counter</h1>

            <p>{count}</p>
            {/* <button onClick={handleIncreaseCount}>+</button>
            <button onClick={handleDecreaseCount}>-</button> */}
        </div>
    )
}

export default Counter