import React, { useRef } from 'react'

function UseRef() {
    const inputRef =useRef(null)
    function handleClick(){
        console.log(inputRef.current.value)
        inputRef.current.focus()
        inputRef.current.value="Sajid"
        inputRef.current.style.color="red"
    }
  return (
    <div>
        <h1>UseRef</h1>
        <input type="text" placeholder='Enter your name' ref={inputRef} />
        <button onClick={handleClick}>Submit</button>

    </div>
  )
}

export default UseRef

