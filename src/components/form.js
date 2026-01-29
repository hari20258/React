import React, { Component } from 'react';

class form extends Component {
    constructor(props) {
        super(props);
        this.state = {
            username : '',
            comment:'harry'
        };  
    }
    handleUsernameChange = (event) =>{
        this.setState({
            username : event.target.value
        })
    }
    handleUserComments =(event)=>{
        this.setState({
            comment : event.target.value
        })
    }
    handleSubmit =(event)=>{
        alert(`${this.state.username} ${this.state.comment}`)
        event.preventDefault();
    }
    render() {
        const {username,comment} = this.state; // Deconstructing the state avoid using this.state, this is a best practice
        return (
            <form onSubmit = {this.handleSubmit}>
                <div>
                    <label>Username</label>
                    <input type="text" value = {username} onChange={this.handleUsernameChange}/>
                    {/* <input type="text" value = {this.state.username} onChange={this.handleUsernameChange}/> */}
                </div>
                <div>
                    <label>Comments</label>
                    <textarea value = {comment} onChange={this.handleUserComments}></textarea>
                    {/* <textarea value = {this.state.comment} onChange={this.handleUserComments}></textarea> */}
                </div>
                <button type="submit">Submit</button>
            </form>
        );
    }
}

export default form;