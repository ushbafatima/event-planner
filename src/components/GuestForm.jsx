import { memo, useState } from 'react';
import { Plus } from './icons';
import './GuestForm.css';

const GuestForm = memo(({ addGuest }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    addGuest(name.trim(), email.trim());

    // Reset form inputs
    setName('');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className="guest-form">
      <h2 className="form-title">
        <Plus size={24} className="form-title-icon" />
        Add New Guest
      </h2>
      <div className="form-inputs">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name (e.g. Jane Doe)"
          className="form-input"
          required
          aria-label="Guest Name"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address (e.g. jane@example.com)"
          className="form-input"
          required
          aria-label="Guest Email"
        />
        <button
          type="submit"
          className="form-submit-button"
        >
          Add Guest
        </button>
      </div>
    </form>
  );
});

GuestForm.displayName = 'GuestForm';

export default GuestForm;
