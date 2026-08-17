import React, { useEffect, useState } from 'react'

const UserDetails = (props) => {
  const [value,setValue]=useState(2);
  useEffect(()=>{
    setValue(500);
    console.log("use Effect is running");
    return ()=>{
      setValue(null);
      console.log("CleanUp is happening");
    }
  },[value])

  let x=1;
  return (
   <>
   <h1>HI</h1>
   <h1>{props.name}</h1>
   <h1>{props.age}</h1>
   <h1>{props.phoneNo}</h1>
   <h1>{props.place}</h1>
   <h1>{value}</h1>
   <button onClick={()=>setValue((curr)=>curr+1)}>Increase Value</button>
   </>
  )
}

export default UserDetails