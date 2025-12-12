import { memo, useMemo } from 'react';
import { Users, CheckCircle, Clock } from './icons';
import './RsvpSummary.css';

const RsvpSummary = memo(({ guests }) => {
  // Display summary - memoize calculations
  const summary = useMemo(() => {
    const totalGuests = guests.length;
    const confirmedCount = guests.filter(g => g.isConfirmed).length;
    const unconfirmedCount = totalGuests - confirmedCount;
    return { totalGuests, confirmedCount, unconfirmedCount };
  }, [guests]);
  
  const { totalGuests, confirmedCount, unconfirmedCount } = summary;

  return (
    <div className="rsvp-summary">
      <div className="summary-card blue">
        <p className="summary-label">Total Guests</p>
        <p className="summary-value">
          <Users size={24} className="summary-icon" />
          {totalGuests}
        </p>
      </div>
      <div className="summary-card green">
        <p className="summary-label">Confirmed</p>
        <p className="summary-value">
          <CheckCircle size={24} className="summary-icon" />
          {confirmedCount}
        </p>
      </div>
      <div className="summary-card yellow">
        <p className="summary-label">Unconfirmed</p>
        <p className="summary-value">
          <Clock size={24} className="summary-icon" />
          {unconfirmedCount}
        </p>
      </div>
    </div>
  );
});

RsvpSummary.displayName = 'RsvpSummary';

export default RsvpSummary;
