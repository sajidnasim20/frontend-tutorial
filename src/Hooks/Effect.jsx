import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Effect() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState(100)
  const [list, setList] = useState([])

  function increment() {
    setCount(count + 1)
    console.log("Count", count)
  }

 function decrement() {
    setData(data - 1)
    console.log("Data", data)
  }


  useEffect(()=>{
console.log("Use Effect Called")
  },[])

  
  useEffect(()=>{
      axios.get("https://jsonplaceholder.typicode.com/posts").then((res)=>{
      // console.log("Data",res.data)
      setList(res.data)
    }).catch((err)=>{
      console.log("Error",err)
    })
  },[])

  return (
    <>    <h1>Use Effect Tutorial</h1>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <p>Data: {data}</p>
      <button onClick={decrement}>Decrement</button>
<div className="container">
    <div className="row">
      {
        list.map((val,i)=>{
return(
  
      <div className="col-md-6">
        <h3>{val.title}</h3>
        <p>{val.body}</p>
      </div>
  
  
)
        })
      }
        </div>
  </div>
    </>
  )
}

export default Effect

// jsonplaceholder.typicode.com/posts