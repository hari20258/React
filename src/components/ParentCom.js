import React from 'react'
import RegCom from './RegCom'
import PureCom from './PureCom'

class ParentCom extends React.Component {
    constructor(props) {
        super(props)

        this.state = {
            name: "Parent"
        }
    }
    componentDidMount() { // Lifecycle method to update the state after the component is mounted and rendered every two seconds.
        // so every two seconds the state is updated and the component is re-rendered, and the pure component is not re-rendered. But the regular component is re-rendered. 
        //If the parent component is re-rendered, the child component is also re-rendered.
        setInterval(() => {
            this.setState({
                name: "Child"
            })
        }, 2000)
        console.log("Parent Component Mounted");
    }
    render() {
        return (
            <div>
                Parent Component
                <memoComp name={this.state.name} />
                {/* <RegCom name={this.state.name} />
                <PureCom name={this.state.name} /> */}
            </div>
        )
    }
}

export default ParentCom