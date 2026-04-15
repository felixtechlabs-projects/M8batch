import React, { useEffect } from 'react'

const second = () => {
    return("Hello World!!")
}

const Demo = ({name, age}) => {
  let arr = [10, 20, 30];

  // Mounting phase
  useEffect(() => {
    // code 
    console.log("Mounting");
    arr.push(40);
  }, []);

  // Updating Phase
  useEffect(() => {
    console.log("Updating");
  }, [arr]);


  // Unmounting Phase
  useEffect(()=> {
    // Higher Order Function
    console.log("Unmounting Phase")
    return () => {

    }
  }, [])

  const styles = {
    fontWeight: "bold", 
    fontSize: "20px",
    color: "blue"
  }

  return (
    <>
    <div className="box">Demo</div>
    <p> { second() } </p>
    <p style={styles}>I am {name}. I am {age} years old. </p>
    </>
  )
}

export default Demo

