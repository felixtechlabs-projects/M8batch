import React, { useContext } from 'react'
import { DataContext } from '../App'

const Child = () => {
    const myContent = useContext(DataContext);

  return (
    <div>Child
        <p className='text-3xl font-bold'> { myContent } </p>
    </div>
  )
}

export default Child