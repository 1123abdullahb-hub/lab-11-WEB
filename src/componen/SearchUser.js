
import React, { useState } from 'react';
import axios from 'axios';

function SearchUser() {
  const [userId, setUserId] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchUser = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError('');
      setUser(null);

      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${userId}`
      );

      setUser(response.data);
    } catch (err) {
      setError('User not found or API request failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Search User</h2>

      <input
        type="number"
        placeholder="Enter User ID (1-10)"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />

      <button onClick={searchUser}>Search</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {user && (
        <div>
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Username: {user.username}</p>
          <p>City: {user.address.city}</p>
        </div>
      )}
    </div>
  );
}

export default SearchUser;
