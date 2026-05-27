import React, { useEffect, useState } from "react";
import './Home.css';

function Home() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    fetch("http://localhost:3000/users")

      .then((res) => res.json())

      .then((data) => {
        setUsers(data)
      })

  }, [])

  return (

    <div>

      <h1>User List</h1>

      {

        users.map((user) => (

          <h2 key={user.id}>

            ID : {user.id} Name : {user.name}

          </h2>

        ))

      }

    </div>

  )
}

export default Home;