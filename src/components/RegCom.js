import React from 'react'

class RegCom extends React.Component {
    render() {
        console.log("Regular Component Rendered");
        return (
            <div>
                 Regular Component {this.props.name}  {/*regular component is re-rendered every two seconds and the props is from the parent component. */}
            </div>
        )
    }
}

export default RegCom