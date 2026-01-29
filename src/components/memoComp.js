import React from 'react'

function memoComp({name}) {
    console.log("Memo Component Rendered");
  return (
    <div>memoComp {name}</div>
  )
}

export default React.memo(memoComp) // React.memo is a higher-order component that is used to memoize a component.
// It is similar to pure component but it is used for functional components.
// It is used to prevent the component from re-rendering when its props or state changes.