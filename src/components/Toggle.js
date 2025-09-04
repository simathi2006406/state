import React, { useState } from 'react'

function Toggle() {
    const[isDark,setDark]= useState(false);
  return (
    <div style={{
        backgroundColor:isDark ? '#222':'#fff',
        color:isDark?'#eee6e5ff':'#3e0d26ff',
        height:'100vh',
        textAlign:'center',
        paddingTop:50
    }}>
        <h1>{isDark?'Dark Theme':'Light Theme'}</h1>
      <button onClick={()=>setDark(!isDark)}>Toggle Theme</button>
    </div>
  )
}

export default Toggle
