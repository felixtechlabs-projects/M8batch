import { createSlice, nanoid } from "@reduxjs/toolkit"


const initialState = {todos: []}

const todoSlice = createSlice({
    name: "Todo",
    initialState: initialState,
    reducers: {
        todoAdded: (state, action) => {
            state.todos.push({id: nanoid(), name: action.payload})
        },

        todoDeleted: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload)
        }
    }
})

export const { todoAdded, todoDeleted } = todoSlice.actions;

export default todoSlice.reducer;