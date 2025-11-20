import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, waitFor } from '@/test'
import { useUsers } from '../useUsers'
import { userService } from '../../services/userService'

describe('useUsers', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should initialize with loading state', () => {
    vi.spyOn(userService, 'getUsers').mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
      pageSize: 50,
      totalPages: 0
    })

    const { result } = renderHook(() => useUsers())

    expect(result.current.loading).toBe(true)
    expect(result.current.users).toEqual([])
  })

  it('should load users successfully', async () => {
    const mockUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com', position: 'Developer', age: 30, city: 'New York' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', position: 'Designer', age: 28, city: 'London' }
    ]

    vi.spyOn(userService, 'getUsers').mockResolvedValue({
      data: mockUsers,
      total: 2,
      page: 1,
      pageSize: 50,
      totalPages: 1
    })

    const { result } = renderHook(() => useUsers())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.users).toEqual(mockUsers)
    expect(result.current.total).toBe(2)
  })

  it('should handle errors', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(userService, 'getUsers').mockRejectedValue(new Error('Failed to fetch'))

    const { result } = renderHook(() => useUsers())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.error).toBe('Failed to fetch')
    expect(result.current.users).toEqual([])

    consoleError.mockRestore()
  })

  it('should refetch users when refetch is called', async () => {
    const mockUsers = [
      { id: 1, name: 'John Doe', email: 'john@example.com', position: 'Developer', age: 30, city: 'New York' }
    ]

    const getUsersSpy = vi.spyOn(userService, 'getUsers').mockResolvedValue({
      data: mockUsers,
      total: 1,
      page: 1,
      pageSize: 50,
      totalPages: 1
    })

    const { result } = renderHook(() => useUsers())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(getUsersSpy).toHaveBeenCalledTimes(1)

    // Call refetch
    result.current.refetch()

    await waitFor(() => {
      expect(getUsersSpy).toHaveBeenCalledTimes(2)
    })
  })
})
