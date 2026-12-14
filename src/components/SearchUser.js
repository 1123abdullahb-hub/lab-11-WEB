

import React, { useState } from 'react';
import axios from 'axios';

function SearchUser() {
  const [userId, setUserId] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchUser = async () => {
    const id = Number(userId);

    if (!userId || id < 1 || id > 10) {
      setError('Enter a user ID between 1 and 10');
      setUser(null);
      return;
    }

    try {
      setLoading(true);
      setError('');
      setUser(null);

      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      setUser(response.data);
    } catch {
      setError('Unable to fetch user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>API User Search</h2>

      <input
        type="number"
        value={userId}
        placeholder="Enter User ID (1-10)"
        onChange={(e) => setUserId(e.target.value)}
      />

      <button onClick={searchUser}>Search User</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {user && (
        <div>
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Username: {user.username}</p>
        </div>
      )}
    </div>
  );
}

export default SearchUser;

