import React from 'react';

function ChildComponent(props) {
    return (
        <div>
            <h1>Greet Parent</h1>
            {/* <button onClick={props.greetHandler}>Greet Parent</button> this the first method*/}
            <button onClick={() => props.greetHandler('child')}>Greet Parent</button> {/* this the second method where we want to pass a parameter to the parent component, we use a arrow function to pass the parameter to the method*/}
        </div>
    );
}

export default ChildComponent;