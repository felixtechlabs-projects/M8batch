import React, { useMemo, useRef, useState } from 'react'

const Hooks = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const inputRef = useRef(null);
    const products = [
        {id: 1, name: "Laptop", price: 150000},
        {id: 2, name: "Mobile", price: 50000},
        {id: 3, name: "Tablet", price: 80000},
        {id: 4, name: "Watch", price: 56000},
        {id: 5, name: "Head-phones", price: 2000},
        {id: 6, name: "i-Pen", price: 15000},
    ]

    // filtering = () => {
    //     return products.filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
    // }

    const filtering = useMemo(() => {
        return products.filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
    }, [searchTerm]);

    const onFocusToInput = () => {
        inputRef.current.focus();
    }
  return (
    <div>
        Hooks
        <br />
        <input type="text" ref={inputRef} className='border p-2 m-3 ' placeholder='Enter name'/>
        <button className='m-2 p-2 border rounded-lg bg-indigo-500 text-white hover:bg-indigo-700'
        onClick={onFocusToInput}
        > Give Focus </button>

        <br /> <br />
        <input type="search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
        className='border p-2 m-3 '
        />
        <ul>
            { filtering.map((product) => (
                <li key={product.id}> { product.name }  Price: { product.price} </li>
            ))}
        </ul>
    </div>
  )
}

export default Hooks


/**
 * Hooks -> predefined Functions
 * useState => re-rendering, local state
 * useEffect => re-rendering, side effects, life cycle methods
 * useContext =>avoid props drilling
 * 
 * useCallback => local state, not re-rendering
 * useMemo => memoization / caching 
 * 
 * useRef => element reference
 */