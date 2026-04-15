import React, { useContext } from 'react'
import { ThemeContext } from '../App'

const Theme = () => {
   
    const {theme, setTheme} = useContext(ThemeContext);

    const changeCss = () => {
        if(theme == "light") {
          setTheme("dark")   
        } else {
            setTheme("light");
        }
    }
  return (
    <div className={theme === "light" ? 'bg-white text-black' : 'bg-black text-white'}>
        
        Theme

        <button onClick={changeCss} className='border p-2 m-3'> Change Theme </button>


    </div>
  )
}

export default Theme