
import React, { useState } from 'react';

const Mybutton = () => {
    const [counter, setCounter] = useState(0);

    const increment = () => {
        if(counter==10) return
        setCounter(counter + 1);
    };

    const decrement = () => {
        if(counter==0) return;
        setCounter(counter - 1);
    };

    return (
        <>
            <h2>Counter: {counter}</h2>

            <button onClick={increment}>
                Increment (+)
            </button>

            <button onClick={decrement}>
                Decrement (-)
            </button>
        </>
    );
};

export default Mybutton;
