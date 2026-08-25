import { useState, type MouseEvent } from "react";

// an interface lets us describe the shape of data we will use
// we use props to pass data to components so they can be reusable. 
interface Props{
    items: string[];
    heading: string;
    onSelectItem: (item: string) => void; // here we create a callback that the parent can use.
}

// In the function call we have a parameter that is a destructured props so we can use them directly.
function ListGroup({items, heading, onSelectItem}: Props) {
    
    // We use className because class is reserved. 
    // Also remember that in react, a component cannot return more than one element. 
    // If we want multiple elements, we use empty angle brackets which is called a Fragment.
    // Note that in JSX we can't do a foor loop, so we use the map function
    // Also remember that in react lists, we must give each element a key
    // Normally, with an api, we can just give each element the id for the key
    // Notice the conditional statement, we cannot use if statements in jsx, so we do this instead. 

    // Remember that useState is how we pass mutable data that we want to dynamically update. 

    const [selectedIndex, setSelectedIndex] = useState(-1);

    // for the conditional expression, we could have also done: {items.length === 0 ? <p>No item found</p> : null}

    // remember that elements have an option on click attribute that can generate on click events


    // Event handler.
    // We could use this in the on click function if we had complex logic. 
    // const handleClick = (event: MouseEvent) => console.log(event)

    return (
        <>
            <h1>{heading}</h1>
            {items.length === 0 && <p>No item found</p>}
            <ul className="list-disc list-inside space-y-1"> 
                {items.map((item, index) => (
                    <li
                    className={selectedIndex === index ? 'bg-blue-100' : 'bg-white'}
                    key={item}
                    onClick={() => {
                            setSelectedIndex(index);
                            onSelectItem(item);
                        }}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </>
    ); //do not forget about the semicolons here like I tend to do.
}

export default ListGroup;