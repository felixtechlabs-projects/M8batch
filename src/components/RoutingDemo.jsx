import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const RoutingDemo = () => {
    const params = useParams();
    const navigate = useNavigate();
  return (
    <div>RoutingDemo <br />

        { params.id }

        <button onClick={() => navigate("/")} className='m-2 p-3 border'> Go to Home page </button>
    </div>
  )
}

export default RoutingDemo