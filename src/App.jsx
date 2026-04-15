
import './App.css'
import Counter from './components/Counter'
import Demo from './components/Demo'
import Header from './components/Header'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import RoutingDemo from './components/RoutingDemo'
import Conditional from './components/Conditional'
import APIEx from './components/APIEx'
import Parent from './components/Parent'
import { createContext, useState } from 'react'
import Theme from './components/Theme'
import Hooks from './components/Hooks'
import ReducerEx from './components/ReducerEx'
import { Provider } from 'react-redux'
import { store } from './store/store'
import Todo from './components/Todo'
import Signup from './components/Signup'
import Signin from './components/Signin'
import FirestoreTodos from './components/FirestoreTodos'

export const DataContext = createContext("");

export const ThemeContext = createContext("");

function App() {
  const [theme, setTheme] = useState("light");
  return (
    <div className='m-3 p-2'>
      <Provider store={store}>
      <Router>
        <Header />
        <Routes>
          <Route path='/' element={<Demo />} />
          <Route path="/counter" element={<Counter />} />
          {/* Wildcard parameter */}
          <Route path='route/:id' element={<RoutingDemo />} />
          <Route path='conditional' element={<Conditional />} />
          <Route path='api' element={<APIEx />} />
          <Route path="parent" element={
            <DataContext.Provider value='Felix IT Systems'>
              <Parent />
            </DataContext.Provider>
          } />
          <Route path='theme' element={
            <ThemeContext.Provider value={{theme, setTheme}}>
            <Theme />
            </ThemeContext.Provider>
            } />
            
            <Route path='hooks' element={<Hooks />} />
            <Route path='reducerEx' element={<ReducerEx />} />
            <Route path='todo' element={<Todo />} />
            <Route path='signup' element={<Signup />} />
            <Route path='signin' element={<Signin />} />
            <Route path='firebase-todos' element={<FirestoreTodos />} />
        </Routes>
      </Router>
      </Provider>
    </div>
  )
}

export default App
/**
 * Component: reusable part of UI 
 * types:
 * 1) class: blueprint of object, 
 * 2) function: it used to perform a particular task
 * 
 * (HTML { Javascript })
 * 
 * Context API -> 1) Provider 2) Receiver
 */