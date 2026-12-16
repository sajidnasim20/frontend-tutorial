import React, { useContext } from 'react'
import { userContent } from '../UserContent'

function C(props) {
const name =useContext(userContent)
console.log(name,"C com")
  return (
    <div>This is a C Components {props.data}  {name}</div>
  )
}

export default C