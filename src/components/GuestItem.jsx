import { memo, useState } from 'react';
import { Save, X, Send, Edit2, UserMinus, Mail, CheckCircle } from './icons';
import './GuestItem.css';

const GuestItem = memo(({ guest, updateGuest, removeGuest }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(guest.name);
  const [editEmail, setEditEmail] = useState(guest.email);

  const handleSave = () => {
    if (editName.trim() && editEmail.trim()) {
      updateGuest(guest.id, { name: editName.trim(), email: editEmail.trim() });
      setIsEditing(false);
    }
  };

  const handleToggleRsvp = () => {
    // When RSVP is toggled, also update confirmation status
    // RSVP = Confirmed, No RSVP = Unconfirmed
    const newRsvpStatus = !guest.isRsvp;
    updateGuest(guest.id, { 
      isRsvp: newRsvpStatus,
      isConfirmed: newRsvpStatus 
    });
  };

  // Task 7: Update Guest Info (Edit Mode)
  if (isEditing) {
    return (
      <div className={`guest-item editing ${guest.isConfirmed ? 'confirmed' : 'unconfirmed'}`}>
        <div className="edit-inputs">
          <input
            className="edit-input"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Guest Name"
            aria-label="Edit Guest Name"
          />
          <input
            className="edit-input"
            value={editEmail}
            onChange={(e) => setEditEmail(e.target.value)}
            placeholder="Guest Email"
            aria-label="Edit Guest Email"
          />
        </div>
        <div className="edit-actions">
          <button
            onClick={handleSave}
            className="save-button"
            title="Save Changes"
          >
            <Save size={20} />
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="cancel-button"
            title="Cancel Editing"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`guest-item ${guest.isConfirmed ? 'confirmed' : 'unconfirmed'}`}>
      {/* Guest Info */}
      <div className="guest-info">
        <p className="guest-name">
          {guest.name}
          {guest.isConfirmed && <CheckCircle size={16} className="text-green-500 ml-2" />}
        </p>
        <p className="guest-email">
          <Mail size={14} className="mr-1" />
          {guest.email}
        </p>
        <p className="guest-rsvp-status">
          Status: <span className={guest.isRsvp ? 'rsvp-responded' : 'rsvp-waiting'}>
            {guest.isRsvp ? 'Confirmed' : 'Unconfirmed'}
          </span>
        </p>
      </div>

      {/* Actions */}
      <div className="guest-actions">
        {/* RSVP Toggle - RSVP confirms the guest */}
        <button
          onClick={handleToggleRsvp}
          className={`rsvp-button ${guest.isRsvp ? 'responded' : 'waiting'}`}
          title={guest.isRsvp ? "UnRSVP (Unconfirm)" : "RSVP (Confirm)"}
        >
          <Send size={14} className="mr-1" />
          {guest.isRsvp ? 'UnRSVP' : 'RSVP'}
        </button>

        {/* Edit Button */}
        <button
          onClick={() => setIsEditing(true)}
          className="edit-button"
          title="Edit Guest"
        >
          <Edit2 size={16} />
        </button>

        {/* Remove Button */}
        <button
          onClick={() => removeGuest(guest.id)}
          className="remove-button"
          title="Remove Guest"
        >
          <UserMinus size={16} />
        </button>
      </div>
    </div>
  );
});

GuestItem.displayName = 'GuestItem';

export default GuestItem;
