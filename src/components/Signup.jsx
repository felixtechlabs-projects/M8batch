import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { auth } from '../environment/environment';

const Signup = () => {
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })

    const formSubmitted = async (e) => {
        e.preventDefault();
        if (user.password !== user.confirmPassword) {
            alert("Password does not match.");
            return;
        }

        try {
            const response = await createUserWithEmailAndPassword(auth, user.email, user.password);
            console.log(response);
            alert("User registered successfully");
            setUser({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            })
        } catch (error) {
            console.log(error);
            alert(error);
        }

    }
    return (
        <div className='m-3 p-3'>
            <form onSubmit={(e) => formSubmitted(e)}>
                <label htmlFor=""> Enter Full Name: </label>
                <input type="text" className='border p-2 m-3 w-200'
                    placeholder='John Doe' required
                    value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })}
                /> <br />
                <label htmlFor=""> Enter Email: </label>
                <input type="email" className='border p-2 m-3  w-200'
                    placeholder='john@gmail.com' required
                    value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })}
                /> <br />
                <label htmlFor=""> Enter Password: </label>
                <input type="password" className='border p-2 m-3  w-200'
                    placeholder='john@123' required
                    value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })}
                /> <br />
                <label htmlFor=""> Confirm Password: </label>
                <input type="password" className='border p-2 m-3  w-200'
                    placeholder='john@123' required
                    value={user.confirmPassword} onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
                /> <br />
                <button type='submit' className='border p-2 m-3 w-1/2 bg-green-600 hover:bg-green-700 text-white'> Submit </button>
            </form>
        </div>
    )
}

export default Signup