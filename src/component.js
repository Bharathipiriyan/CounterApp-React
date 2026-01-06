import { useState } from "react"

function Counter() {

    let [count, valuechange] = useState(0)


    function increment() {

        valuechange(count + 1)

    }


    function decreament() {

        valuechange(count - 1)

    }


    return (
        <div style={{border:"1px solid black", textAlign:"center", width:"fit-content", marginTop:"18%", marginLeft:"44%"}}>
            <h1>Counter</h1>
            <h1>{count}</h1>
            <button onClick={increment}>Increament</button>
            <button onClick={decreament}>Decreament</button>
        </div>
    )
}

export default Counter