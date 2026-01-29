import React from 'react'

function Columns() {
    const items = []
    return (
        <React.Fragment>   
            {/* {items.map(item => ( // this is the map function for mapping the items and returning through the fragment. As fragments take key as a prop, we use it to avoid the error.
                <React.Fragment key={item.name}>
                    <h1>Title</h1>
                    <p>{item.title}</p>
                </React.Fragment>
            ))}  */}
    {/* <div> // this throws out an error saying that td cant be a child of div. So we use fragment to overcome this. */}
            <td>Name</td>
            <td>Age</td>
            <td>City</td>
    {/* </div> */}
        </React.Fragment>
    )
}

export default Columns