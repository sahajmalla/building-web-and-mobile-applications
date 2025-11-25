import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [usersError, setUsersError] = useState('');
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);

  useEffect(() => {
    fetch('http://localhost:8081/api/message')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error('Failed to fetch message:', err));
  }, []);

  const fetchUsers = async () => {
    setUsers([]);
    setUsersError('');
    setIsLoadingUsers(true);

    try {
      const response = await fetch('http://localhost:8081/users');
      if (!response.ok) {
        throw new Error(`Users request failed with status ${response.status}`);
      }
      const data = await response.json();
      setUsers(Array.isArray(data?.users) ? data.users : []);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      setUsersError('Unable to load users from the backend.');
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const formatAddress = (address) => {
    if (!address) return 'No address on file';
    const lineOne = [address.street, address.houseNumber].filter(Boolean).join(' ').trim();
    const lineTwo = [address.postCode, address.city].filter(Boolean).join(' ').trim();
    const segments = [lineOne, lineTwo].filter(Boolean);
    return segments.length ? segments.join(', ') : 'No address on file';
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>BWMA Portal</h1>
        <p className="Message">
          Message from backend: {message || 'Loading...'}
        </p>

        <section className="Users-section">
          <h2>Registered Users</h2>
          <button className="Users-button" onClick={fetchUsers} disabled={isLoadingUsers}>
            {isLoadingUsers ? 'Loading…' : 'Load Users'}
          </button>

          {isLoadingUsers && (
            <div className="Spinner-wrapper" aria-live="polite">
              <div className="Spinner" role="status" aria-label="Loading users" />
              <p>Waiting for backend response…</p>
            </div>
          )}
          {usersError && <p className="Users-error">{usersError}</p>}
          {!isLoadingUsers && !usersError && users.length === 0 && (
            <p>No users loaded yet. Click the button to fetch data.</p>
          )}
          {!isLoadingUsers && !usersError && users.length > 0 && (
            <ul className="Users-list">
              {users.map((user) => (
                <li key={user.id ?? `${user.firstName}-${user.lastName}`} className="Users-card">
                  <p className="Users-name">
                    {user.firstName ?? 'Unknown'} {user.lastName ?? ''}
                  </p>
                  <p className="Users-detail">
                    <span className="Users-label">Email:</span> {user.eMail ?? '—'}
                  </p>
                  <p className="Users-detail">
                    <span className="Users-label">Phone:</span> {user.phoneNumber ?? '—'}
                  </p>
                  <p className="Users-detail">
                    <span className="Users-label">Address:</span> {formatAddress(user.address)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </header>
    </div>
  );
}

export default App;
