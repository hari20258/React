import React from 'react';

// const Greet = ({name, heroname}) => { // This is the deconstruction of props in the function parameters
const Greet = (props) => {
    const {name, heroname} = props; // This is the deconstruction of props in the function body
    console.log(props);
    return (
        <div>
            {/* <h1>Hello {props.name} a.k.a {props.heroname}</h1>  this is before using deconstruction of props*/}
            <h1>Hello {name} a.k.a {heroname}</h1> {/* this is after using deconstruction of props*/}
            {props.children} {/* This is the children props we are passing from the parent component and also JSX should have only one wrapper element thats why we use div tag. As we can return only one HTML element from a component */}
        </div>
    );
}

export default Greet;
