import React, { Component } from 'react';
import ChildComponent from './childComponent';

class ParentComponent extends Component {
    constructor() {
        super();
        this.state = {
            parentName: 'Jake'
        };
        this.greetParent = this.greetParent.bind(this);
    }
    // greetParent() { // this is the first method where we are not passing any parameters to the method
    //     alert(`Hello ${this.state.parentName}`);
    // }
    greetParent(childName) { // this is the second method where we are passing a parameter to the method from the child component
        alert(`Hello ${this.state.parentName} from ${childName}`);
    }
    render() {
        return (
            <div>
                <h1>Parent Component</h1>
                <ChildComponent greetHandler={this.greetParent} /> {/* Passing the greetParent method as a prop to the ChildComponent */}
            </div>
        );
    }
}

export default ParentComponent;