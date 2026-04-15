import axios from 'axios';
import React, { useEffect, useLayoutEffect, useState } from 'react'

const APIEx = () => {
    const [postArray, setPostArray] = useState([]);

    const fetchAllPosts = async() => {
        try {
            const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
            console.log(response);
            const arr = response.data;
            setPostArray(arr);
        } catch(error) {
            console.log(error);
        }
    }

    // Mouting
    useEffect(() => {
        // api call => side effect
        console.log("Use Effect Called");
        fetchAllPosts();
    }, []);

    // first -> constructor
    useLayoutEffect(() => {
        console.log("Use Layout Effect called");
    }, []);
    
  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th> UserId </th>
                    <th> Id </th>
                    <th> Title </th>
                    <th> Body </th>
                </tr>
            </thead>
            <tbody>
                {
                    postArray.length > 0 && postArray.map((post) => (
                        <tr key={post.id}>
                            <td> { post.userId } </td>
                            <td> { post.id } </td>
                            <td> { post.title } </td>
                            <td> { post.body } </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
  )
}

export default APIEx

// props vs state
// immutable(not change) vs Mutable local variable (change)
// state => re-render, props -> render

// Hooks -> functions 
// 