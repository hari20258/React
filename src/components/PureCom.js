import React, { PureComponent } from 'react'

class PureCom extends PureComponent { // pure component is a component that is only re-rendered when its props or state changes.
//⁠It's crucial not to directly mutate objects or arrays passed as props or used in state with Pure Components. 
// Since shallow comparison only checks for reference equality for complex types, mutating an existing object/array won't trigger a re-render. Always return a new object or array when updating complex props or state to ensure the Pure Component detects changes.
    render() {
        console.log("Pure Component Rendered");
        return (
            <div>
                Pure Component {this.props.name}
            </div>
        )
    }
}

export default PureCom
