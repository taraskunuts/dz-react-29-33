import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { addContact } from "../../redux/contactsSlice";

import css from "./ContactForm.module.css";

function ContactForm() {
  const dispatch = useDispatch();

  const contacts = useSelector(
    state => state.contacts
  );

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = e => {
    e.preventDefault();

    const exists = contacts.find(
      contact =>
        contact.name.toLowerCase() ===
        name.toLowerCase()
    );

    if (exists) {
      alert(`${name} is already in contacts`);
      return;
    }

    dispatch(
      addContact({
        id: Date.now().toString(),
        name,
        number,
      })
    );

    setName("");
    setNumber("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={css.form}
    >
      <input
        type="text"
        placeholder="Name"
        value={name}
        required
        onChange={e =>
          setName(e.target.value)
        }
      />

      <input
        type="tel"
        placeholder="Phone"
        value={number}
        required
        onChange={e =>
          setNumber(e.target.value)
        }
      />

      <button type="submit">
        Add contact
      </button>
    </form>
  );
}

export default ContactForm;