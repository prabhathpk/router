import React, { useEffect, useState, useContext } from 'react';
import './App.css';
import axios from "axios";

export const UserContext = React.createContext();

function User({ children }) {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users?_limit=2")
      .then(data => setUsers(data.data));
  }, []);

  return (
    <UserContext.Provider value={users}>
      {children}
    </UserContext.Provider>
  );
}

export default User;
