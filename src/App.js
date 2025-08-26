import { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [display, setDisplay] = useState([]);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [edit, setEdit] = useState(null);
  //GET
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setDisplay(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  //POST
  const handleAddUser = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        body: JSON.stringify({
          name,
          username,
          email,
        }),
        headers: { "Content-type": "application/json" },
      });
      const data = await res.json();
      const newData = {
        id: Date.now(),
        name,
        username,
        email,
      };
      setDisplay([...display, newData]);
      setName("");
      setUsername("");
      setEmail("");
    } catch (error) {
      console.log(error);
    }
  };

  //DELETE
  const handleDelete = async (id) => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: "DELETE",
        }
      );
      const data = await res.json();
      setDisplay(display.filter((cc) => cc.id !== id));
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  //UPDATE
  const handleUpdate = async () => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/users/${edit}`,
        {
          method: "PATCH",
          body: JSON.stringify({ id: edit, name, username, email }),
          headers: { "Content-type": "application/json" },
        }
      );
      const data = await res.json();
      setDisplay(
        display.map((cc) => (cc.id === edit ? { ...cc, ...data } : cc))
      );
      setEdit(null);
      setName("");
      setUsername("");
      setEmail("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (user) => {
    setEdit(user.id);
    setName(user.name);
    setUsername(user.username);
    setEmail(user.email);
  };
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
      <input
        type="text"
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="text"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={edit ? handleUpdate : handleAddUser}>
        {edit ? "Update User" : "Add User"}
      </button>
      {display?.map((cc) => (
        <div key={cc.id} className="user-card">
          <h4>{cc.name}</h4>
          <h4>{cc.username}</h4>
          <h4>{cc.email}</h4>
          <button onClick={() => handleDelete(cc.id)}>Delete</button>
          <button onClick={() => handleEdit(cc)}>Edit</button>
          <hr />
        </div>
      ))}
    </div>
  );
}
