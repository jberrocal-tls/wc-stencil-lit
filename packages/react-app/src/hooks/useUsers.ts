import { useState, useEffect, useCallback } from 'react';
import { userService, User, PaginatedResponse, SearchParams } from '../services/userService';

interface UseUsersResult {
  users: User[];
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  refetch: () => void;
}

/**
 * Hook to fetch and paginate users
 */
export function useUsers(initialPage = 1, initialPageSize = 20): UseUsersResult {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [paginationData, setPaginationData] = useState({
    total: 0,
    totalPages: 0,
  });

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await userService.getUsers(page, pageSize);
      setUsers(response.data);
      setPaginationData({
        total: response.total,
        totalPages: response.totalPages,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    loading,
    error,
    total: paginationData.total,
    page,
    pageSize,
    totalPages: paginationData.totalPages,
    setPage,
    setPageSize,
    refetch: fetchUsers,
  };
}

interface UseUserResult {
  user: User | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Hook to fetch a single user by ID
 */
export function useUser(id: number): UseUserResult {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await userService.getUserById(id);
      setUser(userData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch user');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return {
    user,
    loading,
    error,
    refetch: fetchUser,
  };
}

interface UseSearchUsersResult extends UseUsersResult {
  search: (params: SearchParams) => void;
  clearSearch: () => void;
  searchParams: SearchParams;
}

/**
 * Hook to search users with filters
 */
export function useSearchUsers(
  initialPage = 1,
  initialPageSize = 20
): UseSearchUsersResult {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [searchParams, setSearchParams] = useState<SearchParams>({});
  const [paginationData, setPaginationData] = useState({
    total: 0,
    totalPages: 0,
  });

  const searchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await userService.searchUsers(searchParams, page, pageSize);
      setUsers(response.data);
      setPaginationData({
        total: response.total,
        totalPages: response.totalPages,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search users');
    } finally {
      setLoading(false);
    }
  }, [searchParams, page, pageSize]);

  useEffect(() => {
    if (Object.keys(searchParams).length > 0) {
      searchUsers();
    }
  }, [searchUsers, searchParams]);

  const search = useCallback((params: SearchParams) => {
    setSearchParams(params);
    setPage(1); // Reset to first page on new search
  }, []);

  const clearSearch = useCallback(() => {
    setSearchParams({});
    setUsers([]);
    setPaginationData({ total: 0, totalPages: 0 });
  }, []);

  return {
    users,
    loading,
    error,
    total: paginationData.total,
    page,
    pageSize,
    totalPages: paginationData.totalPages,
    setPage,
    setPageSize,
    search,
    clearSearch,
    searchParams,
    refetch: searchUsers,
  };
}

interface UseUserFiltersResult {
  cities: string[];
  positions: string[];
  loading: boolean;
  error: string | null;
}

/**
 * Hook to get available filter options
 */
export function useUserFilters(): UseUserFiltersResult {
  const [cities, setCities] = useState<string[]>([]);
  const [positions, setPositions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        setLoading(true);
        setError(null);
        const [citiesData, positionsData] = await Promise.all([
          userService.getCities(),
          userService.getPositions(),
        ]);
        setCities(citiesData);
        setPositions(positionsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch filters');
      } finally {
        setLoading(false);
      }
    };

    fetchFilters();
  }, []);

  return {
    cities,
    positions,
    loading,
    error,
  };
}

interface UseUserStatisticsResult {
  statistics: {
    totalUsers: number;
    averageAge: number;
    citiesCount: number;
    positionsCount: number;
    ageDistribution: { range: string; count: number }[];
  } | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Hook to get user statistics
 */
export function useUserStatistics(): UseUserStatisticsResult {
  const [statistics, setStatistics] = useState<{
    totalUsers: number;
    averageAge: number;
    citiesCount: number;
    positionsCount: number;
    ageDistribution: { range: string; count: number }[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatistics = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const stats = await userService.getStatistics();
      setStatistics(stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch statistics');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatistics();
  }, [fetchStatistics]);

  return {
    statistics,
    loading,
    error,
    refetch: fetchStatistics,
  };
}
