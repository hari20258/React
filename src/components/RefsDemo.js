import React from 'react'

class RefsDemo extends React.Component {
    constructor(props) {
        super(props)
        this.inputRef = React.createRef()
        this.cbRef = null // callback ref
        this.setCbRef = element => { // setcbref takes in a DOM element as an argument and assigns it to the cbRef property.
            this.cbRef = element
        }
    }
    componentDidMount() {
        if(this.cbRef){
            this.cbRef.focus()
        }
        // this.inputRef.current.focus() // focus is a method of the input element, so the input element is focused when the component is mounted/ basically when the page is reloaded.
        // console.log(this.inputRef) // inputRef is an object that contains the reference to the input element (current object in inspect element console has the actual DOM elements).
    }
    clickHandle = () => {
        alert(this.inputRef.current.value) // value is a property of the input element, so the value of the input element is alerted when the button is clicked.
    }
    render() {
        return (
            <div>
                <input type="text" ref={this.setCbRef} />
                <input type="text" ref={this.inputRef} />
                <button onClick={this.clickHandle}>Focus Input</button>
            </div>
        )
    }
}

export default RefsDemo