import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { auth } from '../environment/environment';

const Signin = () => {
    const [user, setUser] = useState({
        email: "",
        password: ""
    })

    const formSubmitted = async(e) => {
        e.preventDefault();
        try {
            const response = await signInWithEmailAndPassword(auth, user.email, user.password);
            alert("User logged in");
            setUser({
                email: "",
                password: ""
            })
        } catch(error) {
            alert(error);
        }
    }
  return (
    <div className='m-3 p-3'>
        <form onSubmit={formSubmitted}>
            <label htmlFor=""> Enter Email: </label>
            <input type="email" className='m-2 p-3 border' 
            value={user.email} onChange={(e) => setUser({...user, email: e.target.value})}
            />
            <br />
            <label htmlFor=""> Enter Password: </label>
            <input type="password" className='m-2 p-3 border' 
            value={user.password} onChange={(e) => setUser({...user, password: e.target.value})}
            />
            <br />
            <button className='border p-2 m-3 w-1/2 bg-green-600 hover:bg-green-700 text-white'> Submit </button>
        </form>
    </div>
  )
}

export default Signin