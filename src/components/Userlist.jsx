import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Userlist = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data))
      .catch(err => console.log(err))
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h2>Users List</h2>

      {users.map(user => (
        <div key={user.id}>
          <Link to={`/user/${user.id}`}>
            {user.name}
          </Link>
        </div>
      ))}
    </div>
  )
}

export default Userlist
