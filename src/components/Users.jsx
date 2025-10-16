import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const { id } = useParams();
  const [user, setUser] = useState({});

  async function fetchUser() {
    const { data } = await axios.get(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
    setUser(data);
  }
  useEffect(() => {
    fetchUser()
  }, [])
  // const { name } = useParams()
  // const { username } = useParams()
  // const { email } = useParams()
  // console.log(username)
  // return <h1>{`https://jsonplaceholder.typicode.com/users/{${id}}`}</h1>
  return (
    <div>
        <Link to="/">Go Back</Link>
      <p>{user.id}</p>
      <p>{user.name}</p>
      <p>{user.email}</p>
      <p>{user.username}</p>
    </div>
  );
}

export default Users;
