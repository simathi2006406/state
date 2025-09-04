import React, { useEffect, useState } from 'react'

function Effect() {
    // State Variable
    const [name,setName]=useState('');
    useEffect( ()=>{
        const saved=localStorage.getItem('name');
        if(saved)setName(saved);
    },[]

    );
    const handleChange=(e)=>{
        setName(e.target.value);
        localStorage.setItem('name',e.target.value);
    }
  return (
    <div>
      <input type='text'placeholder='Enter your name' value={name} onChange={handleChange}></input>
      <p>Hello,{name ||'Everybody'}</p>
    </div>
  )
}

export default Effect
