import { useState, useRef } from 'react'

function Display2(){
    const [name,setName]=useState()
    const input = useRef()
    const view=()=>{
        console.log("the data is....: ",input.current.value) 
        setName(input.current.value)
    }
    return(
        <>
        <h1>i'm from Display2 {name}</h1>
        <input type="text" ref={input}></input>
        <button onClick ={view}>Click</button>
        </>
    )
}

export default Display2;
