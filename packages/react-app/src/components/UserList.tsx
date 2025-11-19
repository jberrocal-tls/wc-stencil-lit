import { useUsers } from '../hooks/useUsers';
import './UserList.css';

export function UserList() {
  const { users, loading, error, page, totalPages, setPage } = useUsers(1, 20);

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="user-list-container">
      <h2>User List</h2>

      <div className="user-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <div className="user-header">
              <h3>{user.name}</h3>
              <span className="user-id">#{user.id}</span>
            </div>
            <div className="user-details">
              <p className="user-position">{user.position}</p>
              <p className="user-email">{user.email}</p>
              <div className="user-meta">
                <span>{user.age} years</span>
                <span>•</span>
                <span>{user.city}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="pagination-btn"
        >
          Previous
        </button>
        <span className="pagination-info">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
          className="pagination-btn"
        >
          Next
        </button>
      </div>
    </div>
  );
}
