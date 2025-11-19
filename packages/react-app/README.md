# React App - User Management

React application with simulated API for user management.

## Features

- **Mock API Service**: Simulates API calls with realistic delays
- **1000 Random Users**: Pre-generated dataset with user information
- **Custom React Hooks**: Easy-to-use hooks for data fetching
- **Pagination**: Built-in pagination support
- **Search & Filters**: Advanced filtering capabilities
- **TypeScript**: Full type safety

## User Data Structure

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  position: string;
  age: number;
  city: string;
}
```

## API Service Methods

### `userService.getUsers(page, pageSize)`
Get paginated list of users.

```typescript
const response = await userService.getUsers(1, 20);
// Returns: { data: User[], total: number, page: number, pageSize: number, totalPages: number }
```

### `userService.getUserById(id)`
Get a single user by ID.

```typescript
const user = await userService.getUserById(42);
// Returns: User | null
```

### `userService.searchUsers(params, page, pageSize)`
Search users with filters.

```typescript
const response = await userService.searchUsers(
  {
    query: 'john',
    city: 'New York',
    position: 'developer',
    minAge: 25,
    maxAge: 40
  },
  1,
  20
);
```

### `userService.getCities()`
Get list of all unique cities.

### `userService.getPositions()`
Get list of all unique positions.

### `userService.getStatistics()`
Get user statistics and age distribution.

## React Hooks

### `useUsers(page?, pageSize?)`
Hook to fetch and paginate users.

```typescript
function UserList() {
  const { users, loading, error, page, totalPages, setPage } = useUsers(1, 20);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}
```

### `useUser(id)`
Hook to fetch a single user.

```typescript
function UserProfile({ userId }: { userId: number }) {
  const { user, loading, error } = useUser(userId);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;

  return <div>{user.name}</div>;
}
```

### `useSearchUsers(page?, pageSize?)`
Hook to search users with filters.

```typescript
function SearchableUserList() {
  const { users, loading, search, clearSearch } = useSearchUsers();

  const handleSearch = () => {
    search({
      query: 'john',
      city: 'New York',
      minAge: 25,
      maxAge: 40
    });
  };

  return (
    <div>
      <button onClick={handleSearch}>Search</button>
      <button onClick={clearSearch}>Clear</button>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

### `useUserFilters()`
Hook to get available filter options.

```typescript
function FilterForm() {
  const { cities, positions, loading } = useUserFilters();

  return (
    <select>
      {cities.map(city => (
        <option key={city} value={city}>{city}</option>
      ))}
    </select>
  );
}
```

### `useUserStatistics()`
Hook to get user statistics.

```typescript
function Statistics() {
  const { statistics, loading } = useUserStatistics();

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <p>Total Users: {statistics.totalUsers}</p>
      <p>Average Age: {statistics.averageAge}</p>
      <p>Cities: {statistics.citiesCount}</p>
    </div>
  );
}
```

## Scripts

```bash
# Generate users data (already generated, run if you want to regenerate)
npm run generate:users

# Start development server
npm run dev

# Build for production
npm run build
```

## File Structure

```
src/
├── data/
│   └── users.json              # 1000 generated users
├── services/
│   └── userService.ts          # API service simulation
├── hooks/
│   └── useUsers.ts             # React hooks for data fetching
├── components/
│   ├── UserList.tsx            # Example component
│   └── UserList.css
└── App.tsx
```

## Example Usage in App

The `UserList` component in `src/components/UserList.tsx` provides a complete example of:
- Fetching paginated users
- Displaying user cards
- Implementing pagination controls
- Loading and error states

Run `npm run dev` to see it in action!
