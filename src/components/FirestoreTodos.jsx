import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { db } from '../environment/environment';

const FirestoreTodos = () => {
    const [input, setInput] = useState("");
    const [todoArray, setTodoArray] = useState([]);
    const [editTodo, setEditTodo] = useState(null);
    const [editInput, setEditInput] = useState("");
    const handleSave = async () => {
        try {
            await addDoc(collection(db, "todos"), {
                title: input
            })
            setInput("");
            fetchAllTodos();
        } catch (error) {
            console.log(error);
        }
    }

    const fetchAllTodos = async () => {
        try {
            const snaps = await getDocs(collection(db, "todos"));
            let array = [];
            snaps.forEach(snap => {
                const data = snap.data();
                data.id = snap.id;
                array.push(data);
            })
            setTodoArray(array);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchAllTodos();
    }, [])

    const editMyTodo = (todo) => {
        setEditTodo(todo.id);
        setEditInput(todo.title);
    }

    const updateTodo = async (id) => {
        try {
            await updateDoc(doc(db, "todos", id), {
                title: editInput
            })
            setEditInput("");
            setEditTodo(null);
            fetchAllTodos();
        } catch (error) {
            console.log(error);
        }
    }

    const deleteMyTodo = async(id) => {
        try {
            await deleteDoc(doc(db, "todos", id));
            fetchAllTodos();
        }catch (error) {
            console.log(error);
        }
    }

    return (
        <div className='p-2 m-3'>
            <h3 className='font-bold text-2xl text-blue-700'> Firebase Todo</h3>
            <input type="text"
                className='border w-3/4 p-2 m-3' placeholder='Reading a book'
                value={input} onChange={(e) => setInput(e.target.value)}
            /> <br />

            <button className='border p-2 m-3 text-white bg-green-600 hover:bg-green-700'
                onClick={handleSave}
            > Save </button>

            <table>
                <thead>
                    <tr>
                        <th> Sr.No. </th>
                        <th> Title </th>
                        <th> Actions </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        todoArray.map((todo, index) => (
                            <tr key={todo.id}>
                                <td> {index + 1} </td>
                                <td>
                                    {editTodo != null && editTodo == todo.id ? <>
                                        <input type="text" className='border w-3/4 p-2 m-3'
                                            value={editInput} onChange={(e) => setEditInput(e.target.value)}
                                        />
                                    </> : todo.title}

                                </td>
                                <td>
                                    {
                                        editTodo != null && editTodo == todo.id ? <>
                                            <button className='border p-2 m-3 text-white bg-yellow-600 hover:bg-yellow-700'
                                                onClick={() => updateTodo(todo.id)}
                                            > Save </button>
                                            <button className='border p-2 m-3 text-white bg-red-600 hover:bg-red-700'
                                                onClick={() => setEditTodo(null)}
                                            > Cancel </button>

                                        </> : <>
                                            <button className='border p-2 m-3 text-white bg-yellow-600 hover:bg-yellow-700'
                                                onClick={() => editMyTodo(todo)}
                                            > Edit </button>
                                            <button className='border p-2 m-3 text-white bg-red-600 hover:bg-red-700'
                                            onClick={() => deleteMyTodo(todo.id)}
                                            > Delete </button>
                                        </>
                                    }
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>


        </div>
    )
}

export default FirestoreTodos

/**
 * SQL vs NoSQL
 * Fixed Schema -> SQL
 * tables, records, attributes, constraints
 * relations one to one, one to many, many to many => normalize
 * association(has a), Inheritance(is a)
 * 
 * Library Management System
 * users
 * id(unique, auto_increment,not null) name(not-null) address(null) email(unique) contact(unique)
 * 
 * books
 * id name       author     price 
 * 1. Let Us C.  Kanetkar.  350
 * 
 * students
 * id userId class marks grade
 * 
 * Librarian
 * id userId designation salary
 * 
 * book_history
 * id  student_id   book_id   createdAt   expiry_date  
 * 
 * 
 * 
 * collections, documents, fields, variable schema
 * JSON 
 * 
 * 
 * 
 */