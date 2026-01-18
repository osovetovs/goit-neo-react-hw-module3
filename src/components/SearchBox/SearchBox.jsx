import styles from './SearchBox.module.css';

const SearchBox = ({ value, onFilter }) => (
  <div className={styles.box}>
    <label>Find by name</label>
    <input
      type="text"
      className={styles.input}
      value={value}
      onChange={(e) => onFilter(e.target.value)}
    />
  </div>
);

export default SearchBox;
