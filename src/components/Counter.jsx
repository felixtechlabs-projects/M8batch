import React, { useState } from 'react'

const Counter = () => {
    let [counter, setCounter] = useState(0);

    const increment = () => {
        setCounter(counter + 1);
    }
    const decrement = () => {
        setCounter(counter - 1);
    }
  return (
    <div>
        
        Counter: {counter}
        <br /> <br />
        <button className='m-2 p-2 border rounded-lg bg-indigo-500 text-white hover:bg-indigo-700' onClick={increment}> Increment </button>

        <button className='m-2 p-2 border rounded-lg bg-indigo-500 text-white hover:bg-indigo-700' onClick={decrement}> Decrement</button>

    </div>
  )
}

export default Counter