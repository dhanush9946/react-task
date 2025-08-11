import React, { useEffect, useState } from 'react'

function List() {
  const [list,setList]=useState([]);

  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then((response)=> response.json())
    .then((data)=>{
      setList(data)
    })
    .catch((error)=> console.error("note found",error))

    
  },[])
  return (
    <div>
      <h1>lists</h1>
    <ul>
      {list.map((l)=>(
        <li key={l.index}>{l.name}</li>
      ))}
      </ul>
    </div>
  )
}

export default List