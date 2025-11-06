import React from 'react'

const Table = () => {
    const userData = [
        {
            name:'vaishnavi',
            age:21,
            email:'vaishnavi@gmail.com',
            id:1
        },
        {
            name:'vishwajeet',
            age:19,
            email:'vishwajeet@gmail.com',
            id:2
        },
        {
            name:'bhumi',
            age:9,
            email:'bhumi@gmail.com',
            id:3
        }

    ]
  return (
    <div>
        <h1>User Information</h1>
        <table border="1">
            <thead>
                <tr>
                    <td>Name</td>
                    <td>Age</td>
                    <td>Email</td>
                    <td>Id</td>
                </tr>
            </thead>
            <tbody>
                {
                    userData.map((user)=>(
                        
                            <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                            <td>{user.email}</td>
                            <td>{user.id}</td>
                        </tr>
                        
                        
                    ))
                }
            </tbody>
        </table>
      
    </div>
  )
}

export default Table
