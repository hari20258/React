import React, { Component } from 'react';

class userGreeting extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoggedIn: false
        };
    }

    render() {
        return this.state.isLoggedIn && <h1>Welcome to the user component</h1> // This is the conditional rendering using short circuit.


        // return ( // This is the conditional rendering using ternary operator
        //     this.state.isLoggedIn ? (<h1>Welcome to the user component</h1>) : (<h1>Welcome to the guest component</h1>)
        // )

        // let message; // This is the conditional rendering using element variable
        // if (this.state.isLoggedIn){
        //     message = <h1>Welcome to the user component</h1>;
        // }else{
        //     message = <h1>Welcome to the guest component</h1>;
        // }
        // return <div>{message}</div>;


        // if (this.state.isLoggedIn) { // This is the conditional rendering using if else statement
        //     return (
        //         <h1>Welcome to the user component</h1>
        //     );
        // } else {
        //     return (
        //         <h1>Welcome to the guest component</h1>
        //     );
        // }
        // <div> before using if else statement
        //     <h1>Welcome to the user component</h1>
        //     <h1>Welcome to the guest component</h1>
        // </div>
    }
}

export default userGreeting;