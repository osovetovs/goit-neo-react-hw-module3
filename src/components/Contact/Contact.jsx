import styles from './Contact.module.css';

const Contact = ({ contact, onDelete }) => (
  <li className={styles.item}>
    <span>
      {contact.name}: {contact.number}
    </span>
    <button className={styles.button} onClick={() => onDelete(contact.id)}>
      Delete
    </button>
  </li>
);

export default Contact;
