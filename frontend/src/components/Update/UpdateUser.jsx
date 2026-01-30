import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./UpdateUser.css";

function Update() {
  const { id } = useParams();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const navigate = useNavigate();

  // Fetch single user
  useEffect(() => {
    axios
      .get("http://localhost:3001/users/" + id)
      .then((res) => {
        setName(res.data.name);
        setAge(res.data.age);
      })
      .catch((err) => console.log(err));
  }, [id]);

  // Update user
  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put("http://localhost:3001/updateUser/" + id, {
        name,
        age: Number(age),
      })
      .then(() => {
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>Update User</h2>
        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-btn">Update</button>
        </form>
      </div>
    </div>
  );
}

export default Update;
