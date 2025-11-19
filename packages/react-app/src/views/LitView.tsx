import { useEffect, useRef, useState } from 'react';
import { userService, User } from '../services/userService';
import './LitView.css';

export function LitView() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [cities, setCities] = useState<Array<{ label: string; value: string }>>([]);
  const [positions, setPositions] = useState<Array<{ label: string; value: string }>>([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('');

  const tableRef = useRef<HTMLElement>(null);
  const citySelectRef = useRef<HTMLElement>(null);
  const positionSelectRef = useRef<HTMLElement>(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [selectedCity, selectedPosition, users]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [usersResponse, citiesData, positionsData] = await Promise.all([
        userService.getUsers(1, 1000),
        userService.getCities(),
        userService.getPositions(),
      ]);

      setUsers(usersResponse.data);

      setCities([
        { label: 'All Cities', value: '' },
        ...citiesData.map(city => ({ label: city, value: city })),
      ]);

      setPositions([
        { label: 'All Positions', value: '' },
        ...positionsData.map(pos => ({ label: pos, value: pos })),
      ]);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...users];

    if (selectedCity) {
      filtered = filtered.filter(user => user.city === selectedCity);
    }

    if (selectedPosition) {
      filtered = filtered.filter(user => user.position === selectedPosition);
    }

    setFilteredUsers(filtered);
  };

  useEffect(() => {
    // Set up event listeners for web components
    const citySelect = citySelectRef.current;
    const positionSelect = positionSelectRef.current;
    const table = tableRef.current;

    const handleCityChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ value: string; label: string }>;
      setSelectedCity(customEvent.detail.value);
    };

    const handlePositionChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ value: string; label: string }>;
      setSelectedPosition(customEvent.detail.value);
    };

    const handleSort = (e: Event) => {
      const customEvent = e as CustomEvent<{ column: string | null; direction: 'asc' | 'desc' | null }>;
      console.log('Sort:', customEvent.detail);
    };

    const handleRowSelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ row: User; index: number; selected: boolean }>;
      console.log('Row selected:', customEvent.detail);
    };

    if (citySelect) {
      citySelect.addEventListener('change', handleCityChange);
    }

    if (positionSelect) {
      positionSelect.addEventListener('change', handlePositionChange);
    }

    if (table) {
      table.addEventListener('sort', handleSort);
      table.addEventListener('row-select', handleRowSelect);
    }

    return () => {
      if (citySelect) {
        citySelect.removeEventListener('change', handleCityChange);
      }
      if (positionSelect) {
        positionSelect.removeEventListener('change', handlePositionChange);
      }
      if (table) {
        table.removeEventListener('sort', handleSort);
        table.removeEventListener('row-select', handleRowSelect);
      }
    };
  }, []);

  useEffect(() => {
    // Update web component properties when data changes
    if (citySelectRef.current) {
      (citySelectRef.current as any).options = cities;
    }
    if (positionSelectRef.current) {
      (positionSelectRef.current as any).options = positions;
    }
    if (tableRef.current) {
      (tableRef.current as any).data = filteredUsers;
      (tableRef.current as any).loading = loading;
    }
  }, [cities, positions, filteredUsers, loading]);

  const columns = [
    { key: 'id', label: 'ID', sortable: true, width: '80px' },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'position', label: 'Position', sortable: true },
    { key: 'age', label: 'Age', sortable: true, width: '100px' },
    { key: 'city', label: 'City', sortable: true },
  ];

  useEffect(() => {
    if (tableRef.current) {
      (tableRef.current as any).columns = columns;
    }
  }, []);

  return (
    <div className="lit-view">
      <div className="view-header">
        <h2>Lit Components View</h2>
        <p className="subtitle">
          Using Lit web components to display {filteredUsers.length} of {users.length} users
        </p>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>City</label>
          <lit-select
            ref={citySelectRef}
            placeholder="Select city"
          />
        </div>

        <div className="filter-group">
          <label>Position</label>
          <lit-select
            ref={positionSelectRef}
            placeholder="Select position"
          />
        </div>

        {(selectedCity || selectedPosition) && (
          <button
            className="clear-filters-btn"
            onClick={() => {
              setSelectedCity('');
              setSelectedPosition('');
              if (citySelectRef.current) (citySelectRef.current as any).value = '';
              if (positionSelectRef.current) (positionSelectRef.current as any).value = '';
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="table-container">
        <lit-table
          ref={tableRef}
          selectable={true}
          emptyMessage="No users found"
        />
      </div>
    </div>
  );
}
