import React from 'react';

function namelist() {
    const names = ['Bruce', 'Clark', 'Diana', 'Tony'];
    const person = [
        {id: 1, name: 'Bruce', age: 30, skill: 'React'},
        {id: 2, name: 'Clark', age: 25, skill: 'Angular'},
        {id: 3, name: 'Diana', age: 28, skill: 'Vue'},
        {id: 4, name: 'Tony', age: 35, skill: 'React'}
    ];

    const nameList = names.map((name, index) => <h2 key={index}>{index +1} {name}</h2>); //Here we are using index as the key. But using index as a key is not recommended for the list rendering. It is only recommended for the static list.
    //const personList = person.map(person => <Person key={person.id} person={person} />);
    return (
        <div>
            {nameList}
        </div>
    );
}
    //const personList = person.map(person => <h2>I am {person.name}. I am {person.age} years old. I know {person.skill}</h2>); // This is the list rendering using map method but a cleaner version for an array and objects.
    // Now instead of doing this, we map the person object to a JSX element.But write the JSX element in a sperate file for celarer code.

    
//     return ( // This is the list rendering using map method but a cleaner version
//         <div>
//             {nameList}
//         </div>
//     );
// }
//     return (// This is the list rendering using map method.
//         <div>
//             List of names
//             {names.map(name => name)}
//         </div>
//     );
// }

export default namelist;