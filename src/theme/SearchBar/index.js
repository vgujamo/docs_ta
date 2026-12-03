import React from 'react';
import styles from './styles.module.css';

export default function SearchBar() {
  return (
    <form className={styles.searchForm} action="/pesquisa" method="get" role="search">
      <input
        className={`navbar__search-input ${styles.searchInput}`}
        type="search"
        name="q"
        placeholder="Pesquisar"
        aria-label="Pesquisar na documentação"
      />
    </form>
  );
}
