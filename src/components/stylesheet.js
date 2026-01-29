import React from 'react'
import './mystyles.css';

function stylesheet(props) {
    let className = props.primary ? 'primary' : ''; //This is the conditional styling using ternary operator.
  return (
    <h1 className= {`${className} font-xl`}>stylesheet</h1> //This is the conditional styling using template literals for multiple classes.
    //<h1 className={className}>stylesheet</h1>//This is the conditional styling using ternary operator.
  )
}

export default stylesheet