import React from 'react';

const Hello = () => {
    // return ( this is the JSX syntax
    //     <div>
    //         <h1>Hello Hari</h1>
    //     </div>
    // );
    return React.createElement('div', null, React.createElement('h1', null, 'Hello Hari')); // this is the React.createElement syntax meaning without the JSX
}

export default Hello;
