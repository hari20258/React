import React from 'react'

function FramentDemo (){
    return (
        <React.Fragment> {/* This is the long form of fragment. without this using only the html tags will throw an error  saying that there should be only one parent element.
         so to overcome that we can use div tags, but it will add extra elements to the dom. so we use fragment to avoid that. 
         There is also a short form of fragment which is <></> but it is not recommended to use in production code. 
         The fragment can also be used to return multiple elements from a component. 
         For example, if we want to return multiple elements from a component, we can use fragment to avoid that. 
         Another use of fragment is to return multiple elements from a component without adding extra elements to the dom. 
         */}
            <h1>FramentDemo</h1>
            <p>This is a paragraph</p>
        </React.Fragment>
    )
}

export default FramentDemo