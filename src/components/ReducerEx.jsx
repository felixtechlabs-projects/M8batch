import React, { useReducer } from 'react'

// default initial state / global state
export const initialState = {count: 0, lastAction: "none"};

export function reducer(state, action) {
    switch(action.type) {
        case "increment":
            return {count: state.count + 1, lastAction: "Added"};
        case "decrement": 
            return { count: state.count - 1, lastAction: "Subtracted"};
        case "reset":
            return initialState;
        default:
            return state
    }
}

const ReducerEx = () => {
    const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>ReducerEx
        <br />
         Counter: {state.count} 
        <br /> <br />
        <button className='m-2 p-2 border rounded-lg bg-indigo-500 text-white hover:bg-indigo-700'
        onClick={() => dispatch({type: "increment"})}> Increment </button>

        <button className='m-2 p-2 border rounded-lg bg-indigo-500 text-white hover:bg-indigo-700' 
        onClick={() => dispatch({type: "decrement"})}> Decrement</button>

        <button className='m-2 p-2 border rounded-lg bg-indigo-500 text-white hover:bg-indigo-700' 
        onClick={() => dispatch({type: "reset"})}> Reset</button>
    </div>
  )
}

export default ReducerEx

/**
 * Use Reducer: Global state
 * 1) Action: order a coffee
 * 2) Dispatch: pass customer to kitchen
 * 3) Reducer: 1) chef 2) material 3) make
 * 4) state: coffee
 */