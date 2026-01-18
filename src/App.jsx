import { useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import ContactForm from './components/ContactForm/ContactForm';
import SearchBox from './components/SearchBox/SearchBox';
import ContactList from './components/ContactList/ContactList';
import contactsList from './data/contactList.json';
import styles from './App.module.css';

function App() {
  const [contacts, setContacts] = useState(() => {
    try {
      const saved = localStorage.getItem('contacts');
      return saved ? JSON.parse(saved) : contactsList;
    } catch {
      return contactsList;
    }
  });

  const [filter, setFilter] = useState('');

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (values) => {
    if (
      contacts.some((c) => c.name.toLowerCase() === values.name.toLowerCase())
    ) {
      alert('Contact already exists');
      return;
    }

    setContacts((prev) => [...prev, { ...values, id: nanoid() }]);
  };

  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Phonebook</h1>

      <ContactForm onAdd={addContact} />
      <SearchBox value={filter} onFilter={setFilter} />
      <ContactList contacts={filteredContacts} onDelete={deleteContact} />
    </div>
  );
}

export default App;
