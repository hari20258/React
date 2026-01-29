import React, { Component } from 'react';

class EventBinder extends Component {
    constructor(props) {
        super(props);
        this.state = {
            message: 'Hello'
        };
        // this.clickHandler = this.clickHandler.bind(this); // this is one way to bind the event handler which is using the bind keyword to bind the event handler to the constructor.
    }
    // clickHandler() {
    //     this.setState({
    //         message: 'Goodbye'
    //     });
    // }
    clickHandler = () => { //an arrow function as a class property. This basically mean we change the way we define the method in the class.
        this.setState({
            message: 'Goodbye'
        });
    }
    render() {
        return (
            <div>
                <h1>{this.state.message}</h1>
                {/* <button onClick={this.clickHandler.bind(this)}>Click Me</button> // this is one way to bind the event handler which is using the bind keyword to bind the event handler to render method. This method causes to rerender when a state changes. This generates a brand new eventhandler on every render*/}
                {/* <button onClick={() => this.clickHandler()}>Click Me</button> // this is another way to bind the event handler which is using the arrow function to bind the event handler to render method. This method causes to rerender when a state changes. This also generates a brand new eventhandler on every render */}
                <button onClick={this.clickHandler}>Click Me</button> {/* this is another way to bind the event handler which is not using the bind keyword to bind the event handler to render method. This method causes to rerender when a state changes. This generates a brand new eventhandler on every render*/}
            </div>
        );
    }
}

export default EventBinder;