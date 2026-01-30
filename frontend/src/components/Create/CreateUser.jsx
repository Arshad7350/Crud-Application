import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import "./CreateUser.css"

const CreateUser = () => {
    const [name, setName] = useState("")
    const [age, setAge] = useState("")
    const navigate = useNavigate()

    const Submit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:3001/createUser", { name, age: Number(age)})
        .then(result => {
            console.log(result)
            navigate('/')
        })
        .catch(err => console.log(err))
    }

    return (
        <div className="container">
            <div className="form-card">
                <h2>Add User</h2>
                <form onSubmit={Submit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="Enter Name" 
                            value={name}
                            onChange={(e) => setName(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label>Age</label>
                        <input type="number" placeholder="Enter Age" 
                            value={age}
                            onChange={(e) => setAge(e.target.value)} required />
                    </div>

                    <button type="submit" className="submit-btn">Submit</button>
                </form>
            </div>
        </div>
    )
}

export default CreateUser
