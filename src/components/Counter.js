import React, { useState } from 'react'
function Counter() {
    //Syntax for state
    const[count,setCount] = useState(10);
    //Increment Function
    // const increment=()=>{
    //     setCount(count+1 );
    // }

     const decrement=()=>{
        if(count>0){
        setCount(count-1 );
        }
    }

  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={ ()=>setCount(count+1 )}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  )
}


export default Counter
