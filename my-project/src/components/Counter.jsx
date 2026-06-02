import { useState, useCallback, useEffect} from "react"

export default function Counter() {
    const [count,setCount] = useState(0)

    const increment = useCallback(() => {
        setCount(prev => prev + 1);
    },[]);

    useEffect(() => {
        console.log("HAr render bo'lganda chiqadi")
    });
    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={increment}>Oshirish</button>
        </div>
    )
}