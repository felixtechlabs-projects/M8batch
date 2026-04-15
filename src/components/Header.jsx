import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='w-full flex justify-around items-center'>
        <Link className='text-3xl font-bold' to={"/"}> M8Batch </Link>
        <nav>
            <Link className='text-xl border p-3 m-2' to={"/counter"}> Counter </Link>
            <Link className='text-xl border p-3 m-2' to={"/route/12"}> Routing Demo </Link>
            <Link className='text-xl border p-3 m-2' to={"/conditional"}> Conditional </Link>
            <Link className='text-xl border p-3 m-2' to={"/api"}> API Example </Link>
            <Link className='text-xl border p-3 m-2' to={"/parent"}> Parent  </Link>
            <Link className='text-xl border p-3 m-2' to={"/theme"}> Theme  </Link>
            <Link className='text-xl border p-3 m-2' to={"/hooks"}> Hooks  </Link>
            <Link className='text-xl border p-3 m-2' to={"/reducerEx"}> Reducer Ex  </Link>
            <Link className='text-xl border p-3 m-2' to={"/todo"}> Todos using Redux  </Link>
            <Link className='text-xl border p-3 m-2' to={"/signup"}> Signup using Firebase  </Link>
            <Link className='text-xl border p-3 m-2' to={"/signin"}> SignIn using Firebase  </Link>
            <Link className='text-xl border p-3 m-2' to={"/firebase-todos"}> Firebase Todos  </Link>
        </nav>
    </div>
  )
}

export default Header