import { useState } from "react";

function Joke(){
    let URL="https://official-joke-api.appspot.com/jokes/random";
    let[joke,setJoke]=useState([]);
    let get= async()=>{
        let res=await fetch(URL);
        let json=await res.json();
setJoke(json.setup);
    }
    return(
        <>
        <h1>Crack An Random Joke</h1>
        <button onClick={get}>Crack</button>
        <h2>{joke}</h2>
        </>
    )
}
export default Joke;