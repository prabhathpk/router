import React, { useEffect, useState, useContext } from 'react';
import './App.css';
import { UserContext } from './User';

function Contact() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const users = useContext(UserContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://hp-api.onrender.com/api/characters/house/ravenclaw");
        const result = await response.json();
        setData(result);
        setLoading(false);
      } catch (error) {
        setError("Error fetching data");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const renderCharacters = () => {
    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    return (
      <div className='App-body'>
        {data.map((character) => (
          <div key={character.id}>
            <h3>{character.name}</h3>
            <p>House: {character.house}</p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="App-body">
      <h2>Characters</h2>
      {renderCharacters()}
      <h2>User Details</h2>
      <ul>
        {users && users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
    
  );
}

export default Contact;
