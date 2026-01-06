const Summary = ({ selectedSeats, pricePerSeat }) => {
    const totalPrice = selectedSeats.length * pricePerSeat;

    return (
        <div className="card" style={{ background: 'linear-gradient(145deg, var(--bg-card), #1e293b)' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Booking Summary</h3>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                <span>Selected Seats</span>
                <span>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
                <span>Price per seat</span>
                <span>₹{pricePerSeat}</span>
            </div>

            <div style={{
                borderTop: '1px solid var(--border)',
                paddingTop: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 'bold',
                fontSize: '1.25rem',
                color: 'var(--primary)'
            }}>
                <span>Total Price</span>
                <span>₹{totalPrice}</span>
            </div>
        </div>
    );
};

export default Summary;
