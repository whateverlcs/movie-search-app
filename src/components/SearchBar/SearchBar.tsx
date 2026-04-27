import { useState } from 'react';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Movie Search</h1>
      <div className={styles.searchWrapper}>
        <input
          type="text"
          className={styles.input}
          placeholder="Digite o nome do filme"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch();
          }}
        />
        <button className={styles.button} onClick={handleSearch}>
          Buscar
        </button>
      </div>
    </div>
  );
}
