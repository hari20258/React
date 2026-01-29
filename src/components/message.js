import React, { Component } from 'react';

class Message extends Component {
    constructor() {
        super();
        this.state = {
            message: "Welcome visitor"
        }
    }
    changeMessage() {
        this.setState({
            message: "Thank you for visiting"
        })
    }
    render() {
        return (// the this keyword is used to access the props
            <div>
                <h1>{this.state.message}</h1>
                <button onClick={() => this.changeMessage()}>Change Message</button>
            </div>
        );
    }
}

export default Message;