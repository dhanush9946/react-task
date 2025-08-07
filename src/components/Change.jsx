import React from 'react'
import { useState } from 'react';

function Change() {

  const [color,setColor]=useState(false);

  let toggleTheme = ()=>{
    setColor((prev)=> !prev);
  }

  const appStyle = {
    height:'100vh',
    backgroundColor:color? 'black': 'white',
    color:color? 'white': 'black',
    display:'flex',
    alignItem:'center',
    alignContent:'center',
    flexDirection:'column',
    transition:'0.4s'
    }
  return (
    <div style={appStyle}>
      <h1 style={{marginLeft:'43.3%'}}>{color? 'dark mod': 'light mode'}</h1>
      <button style={{width:'100px',height:'35px',marginLeft:'45%', borderRadius:'50px',fontWeight:'bold'}} onClick={toggleTheme}>Switch Theme</button>
    </div>
  )
}

export default Change;