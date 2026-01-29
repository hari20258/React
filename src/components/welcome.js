import React, { Component } from 'react';

class Welcome extends Component {
    render() {
        const {name, heroname} = this.props; // deconstruction of props
        // const {state1,state2} = this.state // deconstruction of state
        return (// the this. a Aeyword is used to access the props
            <div>
                <h1>Welcome {name} a.k.a {heroname}</h1>
            </div>
        );
    }
}

export default Welcome;