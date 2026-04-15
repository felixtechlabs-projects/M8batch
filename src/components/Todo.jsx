import React from 'react'
import AddTodo from './AddTodo'
import { useDispatch, useSelector } from 'react-redux'
import { todoDeleted } from '../slices/todo.slice'

const Todo = () => {
    // const [todoArray, setTodoArray] = useState([]);
    const todoArray = useSelector(state => state.todos)
    const dispatch = useDispatch();
    const deleteTodo = (id) => {
        dispatch(todoDeleted(id));
    }

    return (
    <div>
        <h3 className='font-bold text-2xl'> Todo Application </h3>

        <AddTodo />
        <ul>
        {
            todoArray.map((todo) => (
                <li key={todo.id}> { todo.name }
                    <button className='border p-2 m-3 bg-red-500 hover:bg-red-600'
                    onClick={() => deleteTodo(todo.id)}
                    > Delete </button>
                 </li>
            ))
        }
        </ul>

    </div>
  )
}

export default Todo