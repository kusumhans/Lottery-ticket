import { useEffect, useState } from "react"

export default function Counter(){
    let [countx, setCountX] = useState(0);
    let [county, setCounty] = useState(0);

    let IncCountx= ()=>{
        setCountX(current => current + 1)
    }
    let IncCount= ()=>{
        setCounty(current => current + 1)
    }
    useEffect(function WriteHello(){  //useeffect have some dependeices  
        console.log("hello");
    }, [countx, county])//threee way of depencencies 1 is [] empty arry it means render on one time 2. [countx] it means render countx only 3. [countx,county]
    return(
        <div>
            <h2>countx: {countx}</h2>
            <button onClick={IncCountx}>+1</button>
            <h2>countY: {county}</h2>
            <button onClick={IncCount}>+1</button>
        </div>
    )
}