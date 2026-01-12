import { useEffect, useState } from "react";

export default function Jokes(){
    let [joke, setJoke] = useState({})
    const URL = "https://official-joke-api.appspot.com/random_joke"

    const getNewJoke = async ()=>{
      let response =  await fetch(URL);
      let jsonRes = await response.json();
    //   console.log(jsonRes);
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
        <div>
            <h2>Jokes !</h2>
            <h4>{joke.setup}</h4>
            <h4>{joke.punchline}</h4>
            <button onClick={getNewJoke}>Get new joke</button>
        </div>
    )
}