import React, { Component } from 'react';

class Counter extends Component {
    constructor() {
        super();
        this.state = {
            count: 0
        }
    }
    increment() { // This is the setState function
        // this.setState({
        //     count: this.state.count + 1 // The values are passed as objects as the increment five does not carry the updated value forward.
        // }, () => { // This is the callback function, it will be executed after the state is updated
        //     console.log('Count: ', this.state.count);
        // })
        // console.log('Count: ', this.state.count); // This will print the previous count meaning this code is run before the state is updated
        this.setState(prevState => ({ // This is the setState function that passes a function as an argument to it, this updates the state based on the previous state
            count: prevState.count + 1
        }))
        console.log('Count: ', this.state.count);
    }
    incrementFive() {
        this.increment();
        this.increment();
        this.increment();
        this.increment();
        this.increment();
    }
    render() {
        return (
            <div>
                <h1>Counter</h1>
                <h2>{this.state.count}</h2>
                <button onClick={() => this.incrementFive()}>Increment</button>
            </div>
        );
    }
}

export default Counter;