import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { todoAdded } from '../slices/todo.slice';

const AddTodo = () => {
    const [input, setInput] = useState("");
    const dispatch = useDispatch();
    const saveTodo = () => {
        dispatch(todoAdded(input));
        setInput("");
    }
  return (
    <div>
        <input type="text"
        className='border w-3/4 p-2 m-3' placeholder='Reading a book' 
        value={input} onChange={(e) => setInput(e.target.value)}
        />

        <button className='border p-2 m-3 text-white bg-green-600 hover:bg-green-700'
        onClick={saveTodo}
        > Save </button>

    </div>
  )
}

export default AddTodo