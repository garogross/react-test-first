import { useState } from "react";
import UserForm from "./UserForm";
import UsersList from "./UsersList";

function App() {
  const [users, setUsers] = useState([]);
  return (
    <div>
      <UserForm onAddUser={(user) => setUsers((prev) => [...prev, user])} />
      <hr />
      <UsersList users={users} />
    </div>
  );
}

export default App;
