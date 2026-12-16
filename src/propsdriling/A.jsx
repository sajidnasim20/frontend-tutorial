import React from 'react'
import B from './B'

function A(props) {
  return (
    <div>
        <h1>This is an A Component</h1>
        <B data={props.data}/>
        
        </div>
  )
}

export default A