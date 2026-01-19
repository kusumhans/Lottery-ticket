import { useEffect, useState } from "react";
import './jokes.css';

export default function Jokes(){
    let [joke, setJoke] = useState({})
    const URL = "https://official-joke-api.appspot.com/random_joke"

    const getNewJoke = async ()=>{
      let response =  await fetch(URL);
      let jsonRes = await response.json();
      console.log(jsonRes);
      setJoke({setup: jsonRes.setup, punchline: jsonRes.punchline});
    }
    useEffect( ()=>{
        async function getFirstJoke(){
            let response =  await fetch(URL);
            let jsonRes = await response.json();
            // console.log(jsonRes);
            setJoke({setup: jsonRes.setup, punchline: jsonRes.punchline});
        }
        getFirstJoke();
    },[])

    return (
        <div className="jokes">
            <h2 style={{fontSize: "60px"}}>Jokes !</h2>
            <p style={{ fontSize: "60px", margin: "4px"}}>😜</p>
            <h4 style={{ fontSize: "20px" }}>{joke.punchline}</h4>
            <button onClick={getNewJoke} style={{marginBottom:"20px"}}>Get new joke</button>
        </div>
    )
}