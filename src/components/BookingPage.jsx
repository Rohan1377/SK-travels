import { useState, useEffect } from 'react';
import SeatGrid from './SeatGrid';
import CustomerForm from './CustomerForm';
import Summary from './Summary';

const TICKET_PRICE = 800; // Price per seat

const BookingPage = () => {
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [bookedSeats, setBookedSeats] = useState([]); // Fetch from API
    const [isSuccess, setIsSuccess] = useState(false);

    const toggleSeat = (seatId) => {
        if (bookedSeats.includes(seatId)) return;

        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            // Max 6 seats
            if (selectedSeats.length >= 6) {
                alert("You can only select up to 6 seats.");
                return;
            }
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/bookings');
                const data = await res.json();
                setBookedSeats(data);
            } catch (err) {
                console.error("Failed to fetch bookings:", err);
            }
        };
        fetchBookings();
    }, []);

    const handleBookingSubmit = async (passengerDetails) => {
        try {
            const response = await fetch('http://localhost:5000/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    passenger: passengerDetails, // from CustomerForm
                    seats: selectedSeats,
                    totalPrice: selectedSeats.length * TICKET_PRICE
                })
            });

            if (response.ok) {
                setIsSuccess(true);
                // Optional: Refresh bookings to prevent double booking immediately (though UI will block)
            } else {
                const data = await response.json();
                alert(data.message || 'Booking failed');
            }
        } catch (err) {
            console.error("Booking error:", err);
            alert('Error submitting booking');
        }
    };

    if (isSuccess) {
        return (
            <div className="container animate-fade-in" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <div style={{
                    background: 'rgba(34, 197, 94, 0.1)',
                    color: 'var(--success)',
                    padding: '2rem',
                    borderRadius: '50%',
                    display: 'inline-block',
                    marginBottom: '2rem'
                }}>
                    <svg width="64" height="64" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2>Booking Confirmed!</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
                    Your ticket details have been sent to your email.
                </p>
                <button
                    className="btn btn-primary"
                    style={{ marginTop: '2rem' }}
                    onClick={() => window.location.reload()}
                >
                    Book Another Ticket
                </button>
            </div>
        );
    }

    return (
        <div className="container animate-fade-in">
            <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Select Your Seats</h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 350px',
                gap: '2rem',
                alignItems: 'start'
            }}>
                {/* Left: Seat Selection */}
                <div className="card">
                    <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <Legend color="var(--bg-card)" border="var(--border)" label="Available" />
                        <Legend color="var(--primary)" label="Selected" />
                        <Legend color="#334155" label="Booked" />
                    </div>

                    <SeatGrid
                        selectedSeats={selectedSeats}
                        bookedSeats={bookedSeats}
                        onToggle={toggleSeat}
                    />
                </div>

                {/* Right: Summary & Form */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Summary
                        selectedSeats={selectedSeats}
                        pricePerSeat={TICKET_PRICE}
                    />

                    {selectedSeats.length > 0 && (
                        <CustomerForm
                            selectedCount={selectedSeats.length}
                            onSubmit={handleBookingSubmit}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

const Legend = ({ color, border, label }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        <div style={{
            width: '20px',
            height: '20px',
            backgroundColor: color,
            border: border ? `1px solid ${border}` : 'none',
            borderRadius: '4px'
        }} />
        {label}
    </div>
);

export default BookingPage;
