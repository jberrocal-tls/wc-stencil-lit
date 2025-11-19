import usersData from '../data/users.json';

export interface User {
  id: number;
  name: string;
  email: string;
  position: string;
  age: number;
  city: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface SearchParams {
  query?: string;
  city?: string;
  position?: string;
  minAge?: number;
  maxAge?: number;
}

// Simulate network delay
const simulateDelay = (ms: number = 500): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

class UserService {
  private users: User[] = usersData as User[];

  /**
   * Get all users with pagination
   */
  async getUsers(page: number = 1, pageSize: number = 20): Promise<PaginatedResponse<User>> {
    await simulateDelay(300);

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedUsers = this.users.slice(startIndex, endIndex);

    return {
      data: paginatedUsers,
      total: this.users.length,
      page,
      pageSize,
      totalPages: Math.ceil(this.users.length / pageSize),
    };
  }

  /**
   * Get a single user by ID
   */
  async getUserById(id: number): Promise<User | null> {
    await simulateDelay(200);

    const user = this.users.find(u => u.id === id);
    return user || null;
  }

  /**
   * Search users with filters
   */
  async searchUsers(
    params: SearchParams,
    page: number = 1,
    pageSize: number = 20
  ): Promise<PaginatedResponse<User>> {
    await simulateDelay(400);

    let filteredUsers = [...this.users];

    // Filter by search query (name or email)
    if (params.query) {
      const query = params.query.toLowerCase();
      filteredUsers = filteredUsers.filter(
        user =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );
    }

    // Filter by city
    if (params.city) {
      filteredUsers = filteredUsers.filter(
        user => user.city.toLowerCase() === params.city!.toLowerCase()
      );
    }

    // Filter by position
    if (params.position) {
      filteredUsers = filteredUsers.filter(
        user => user.position.toLowerCase().includes(params.position!.toLowerCase())
      );
    }

    // Filter by age range
    if (params.minAge !== undefined) {
      filteredUsers = filteredUsers.filter(user => user.age >= params.minAge!);
    }

    if (params.maxAge !== undefined) {
      filteredUsers = filteredUsers.filter(user => user.age <= params.maxAge!);
    }

    // Paginate results
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

    return {
      data: paginatedUsers,
      total: filteredUsers.length,
      page,
      pageSize,
      totalPages: Math.ceil(filteredUsers.length / pageSize),
    };
  }

  /**
   * Get unique cities
   */
  async getCities(): Promise<string[]> {
    await simulateDelay(150);

    const cities = [...new Set(this.users.map(u => u.city))];
    return cities.sort();
  }

  /**
   * Get unique positions
   */
  async getPositions(): Promise<string[]> {
    await simulateDelay(150);

    const positions = [...new Set(this.users.map(u => u.position))];
    return positions.sort();
  }

  /**
   * Get user statistics
   */
  async getStatistics(): Promise<{
    totalUsers: number;
    averageAge: number;
    citiesCount: number;
    positionsCount: number;
    ageDistribution: { range: string; count: number }[];
  }> {
    await simulateDelay(250);

    const totalUsers = this.users.length;
    const averageAge = this.users.reduce((sum, u) => sum + u.age, 0) / totalUsers;

    const ageRanges = [
      { range: '20-29', min: 20, max: 29 },
      { range: '30-39', min: 30, max: 39 },
      { range: '40-49', min: 40, max: 49 },
      { range: '50-59', min: 50, max: 59 },
      { range: '60+', min: 60, max: 100 },
    ];

    const ageDistribution = ageRanges.map(({ range, min, max }) => ({
      range,
      count: this.users.filter(u => u.age >= min && u.age <= max).length,
    }));

    return {
      totalUsers,
      averageAge: Math.round(averageAge * 10) / 10,
      citiesCount: new Set(this.users.map(u => u.city)).size,
      positionsCount: new Set(this.users.map(u => u.position)).size,
      ageDistribution,
    };
  }
}

// Export singleton instance
export const userService = new UserService();
