import React from 'react'

const Conditional = () => {

    const arr = [];
    const name = "Codex";

    const myFunction = () => {
        if(arr.length == 0) {
            return(<>
            Array don't have value.
            </>)
        } else {
            return (<>
            Array contains some value.
            </>)
        }
    }

    const swithStatement = () => {
        switch(name) {
            case "Felix":
                return(<> Felix ITs </>);
            case "Codex":
                return(<> Codex ITs </>);
        }
    }

  return (
    <div>
        {swithStatement()} <br /> <br />

        { myFunction() }
        <ul>
            {
                arr.length > 0 && arr.map((ele, index) => (
                    <li key={index}> { ele } </li>
                ))
            }
        </ul>

        <p>
            { name == "Felix" ? (
                <>
                    Felix found    
                </>
            ) : (
                <span> No institute found </span>
            ) }
        </p>



    </div>
  )
}

export default Conditional

// ? :, &&