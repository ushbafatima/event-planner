import { useState, useEffect } from 'react';
import { generateId } from './utils/generateId';
import GuestForm from './components/GuestForm';
import GuestItem from './components/GuestItem';
import RsvpSummary from './components/RsvpSummary';
import HeroSection from './components/HeroSection';
import { Users, X } from './components/icons';
import './App.css';

const App = () => {
  // Start with empty guest list
  const [guests, setGuests] = useState([]);

  // Task 1: Add Guest
  const addGuest = (name, email) => {
    const newGuest = {
      id: generateId(),
      name,
      email,
      isConfirmed: false, // Default to unconfirmed
      isRsvp: false,      // Default to no RSVP
    };
    // Use functional update for correct batching behavior (Task 2/4 concept)
    setGuests(prevGuests => [newGuest, ...prevGuests]);
  };

  // Task 6: Remove Guest
  const removeGuest = (idToRemove) => {
    // Filter the array immutably
    setGuests(prevGuests => prevGuests.filter(guest => guest.id !== idToRemove));
  };

  // Update Guest - Ensure isConfirmed matches isRsvp
  const updateGuest = (idToUpdate, updatedFields) => {
    setGuests(prevGuests => prevGuests.map(guest => {
      if (guest.id === idToUpdate) {
        // If isRsvp is being updated, also update isConfirmed to match
        const updatedGuest = { ...guest, ...updatedFields };
        if ('isRsvp' in updatedFields) {
          updatedGuest.isConfirmed = updatedFields.isRsvp;
        }
        return updatedGuest;
      }
      return guest;
    }));
  };

  // Task 5: Debug Concept - Demonstrate response to state change
  useEffect(() => {
    // console.log("Current guest list size after update:", guests.length);
  }, [guests]);

  // Task 8: Conditional Rendering
  const hasGuests = guests.length > 0;

  return (
    <div className="app-container">
      <HeroSection />

      <main id="main-app-section" className="main-content">
        <div className="content-wrapper">
          <h2 className="main-title">
            Guest Management
          </h2>

          {/* Guest Form (Task 1) */}
          <GuestForm addGuest={addGuest} />

          {/* RSVP Summary (Task 4) */}
          <RsvpSummary guests={guests} />

          {/* Guest List Header */}
          <h3 className="guest-list-header">
            <Users size={24} className="mr-2 text-indigo-600" />
            Current Guest List ({guests.length})
          </h3>

          {/* Guest List (Task 2) */}
          {hasGuests ? (
            <div className="guest-list-container">
              {guests.map(guest => (
                <GuestItem
                  key={guest.id}
                  guest={guest}
                  updateGuest={updateGuest}
                  removeGuest={removeGuest}
                />
              ))}
            </div>
          ) : (
            // Task 8: Conditional rendering for no guests
            <div className="empty-state">
              <X size={48} className="empty-state-icon" />
              <p className="empty-state-text">
                Your guest list is empty! Start by adding a guest above.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer for good measure */}
      <footer className="footer">
        Event Planner App - Built with React & CSS
      </footer>
    </div>
  );
};

export default App;
