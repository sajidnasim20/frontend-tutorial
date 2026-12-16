import React, { useContext } from 'react'
import C from './C'
import { userContent } from '../UserContent'
export default function B(props) {
const name =useContext(userContent)
  return (
    
    <div>
        <h1>This is a B Component {name}</h1>
        <C data={props.data}  />
    </div>
  )
}
