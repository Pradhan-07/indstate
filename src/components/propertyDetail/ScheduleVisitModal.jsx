import React, { useState } from 'react';
import { X, Calendar, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useProperty } from '../../context/PropertyContext';
import { triggerCallNotification } from '../../services/leadNotificationService';

export default function ScheduleVisitModal({ property, isOpen, onClose }) {
  const { submitInquiry } = useProperty();

  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('11:00 AM - 01:00 PM');
  const [visitType, setVisitType] = useState('In-Person Site Visit');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attendees] = useState('2');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen || !property) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    submitInquiry({
      propertyId: property.id,
      propertyTitle: property.title,
      clientName: name,
      clientPhone: `+91 ${phone}`,
      preferredDate: date,
      timeSlot: timeSlot,
      visitType: visitType,
      attendees: attendees,
      status: 'Visit Scheduled'
    });

    triggerCallNotification({
      source: 'Schedule Site Visit / Callback Form',
      leadName: name,
      leadPhone: `+91 ${phone}`,
      property: {
        id: property.id,
        title: property.title,
        price: property.price,
        locality: property.locality,
        city: property.city
      },
      requestedDateTime: `${date} at ${timeSlot} (${visitType})`,
      context: `Scheduled ${visitType} for ${attendees} attendee(s). Property: ${property.title}`
    });

    const styles = getComputedStyle(document.documentElement);
    const navy = styles.getPropertyValue('--navy').trim();
    const brass = styles.getPropertyValue('--brass').trim();
    if (navy && brass) {
      confetti({
        particleCount: 60,
        spread: 55,
        origin: { y: 0.6 },
        colors: [navy, brass]
      });
    }

    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      onClose();
    }, 2800);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={e => e.stopPropagation()}
        style={{ maxWidth: '520px', padding: '32px' }}
      >
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '18px', right: '18px', color: 'var(--navy)' }}
        >
          <X size={20} />
        </button>

        {confirmed ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <CheckCircle2 size={52} color="var(--brass)" style={{ margin: '0 auto 16px auto' }} />
            <h3 style={{ fontSize: '23px', color: 'var(--navy)', marginBottom: '8px' }}>
              Site Visit Confirmed!
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.6 }}>
              Namaste <strong>{name}</strong>! Your {visitType.toLowerCase()} for <strong>{property.title}</strong> is booked for:
            </p>
            <div style={{ background: 'var(--bg-tint-subtle)', border: '1px solid var(--border-color)', padding: '12px', borderRadius: 'var(--radius-md)', margin: '16px 0', fontSize: '14px', fontWeight: 600, color: 'var(--navy)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={16} color="var(--brass)" />
              <span>{date} at {timeSlot}</span>
            </div>
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', display: 'block' }}>
              Our escorted property advisor will meet you at the project reception. Confirmation SMS sent to +91 {phone}.
            </span>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Calendar size={20} color="var(--brass)" />
              <h3 style={{ fontSize: '22px', color: 'var(--navy)' }}>Schedule Property Visit</h3>
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Complimentary escorted site visit with verified project documentation review.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--navy)' }}>
                  Visit Type
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {['In-Person Site Visit', 'Live Video Walkthrough'].map(vt => {
                    const isSelected = visitType === vt;
                    return (
                      <button
                        key={vt}
                        type="button"
                        onClick={() => setVisitType(vt)}
                        style={{
                          padding: '9px',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '12.5px',
                          fontWeight: 500,
                          border: isSelected ? '1.5px solid var(--navy)' : '1px solid var(--border-color)',
                          borderBottom: isSelected ? '2px solid var(--brass)' : '1px solid var(--border-color)',
                          background: isSelected ? 'var(--navy)' : 'var(--white)',
                          color: isSelected ? 'var(--white)' : 'var(--navy)'
                        }}
                      >
                        {vt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: 'var(--navy)' }}>
                    Select Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    style={{ width: '100%', padding: '9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '13px', outline: 'none', color: 'var(--navy)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: 'var(--navy)' }}>
                    Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={e => setTimeSlot(e.target.value)}
                    style={{ width: '100%', padding: '9px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '13px', outline: 'none', background: 'var(--white)', color: 'var(--navy)' }}
                  >
                    <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                    <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
                    <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                    <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: 'var(--navy)' }}>
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kulkarni"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '13px', outline: 'none', color: 'var(--navy)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: 'var(--navy)' }}>
                  Indian Mobile Number (+91)
                </label>
                <div style={{ display: 'flex', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                  <span style={{ background: 'var(--bg-tint-subtle)', padding: '9px 12px', fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600 }}>
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="98765 43210"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                    style={{ width: '100%', padding: '9px 12px', border: 'none', fontSize: '13px', outline: 'none', color: 'var(--navy)' }}
                  />
                </div>
              </div>

              <div style={{ marginTop: '8px' }}>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '14px' }}>
                  Confirm Site Visit Appointment
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
