import React from 'react'

function inline() {
    const heading = {
        fontSize: '72px',
        color: 'blue'
    }
    return (
        <h1 style={heading}>inline</h1> //This is the inline styling. where you have defined the style in a separate variable.
        //<h1 style={{color: 'blue'}}>inline</h1> //This is the inline styling.
    )
}

export default inline