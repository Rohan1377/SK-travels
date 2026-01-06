// clsx removed

const SeatGrid = ({ selectedSeats, bookedSeats, onToggle }) => {
    // Generate 40 seats
    // Layout: 2 seats, Aisle, 2 seats
    // 10 rows
    const rows = 10;
    const cols = 4; // A, B, (Aisle), C, D

    const renderSeat = (row, colIndex) => {
        const colLabel = ['A', 'B', 'C', 'D'][colIndex];
        const seatId = `${row}${colLabel}`;

        const isBooked = bookedSeats.includes(seatId);
        const isSelected = selectedSeats.includes(seatId);

        return (
            <button
                key={seatId}
                onClick={() => onToggle(seatId)}
                disabled={isBooked}
                className={`seat-btn ${isSelected ? 'selected' : ''} ${isBooked ? 'booked' : ''}`}
                style={{
                    width: '40px',
                    height: '40px',
                    margin: '0 2px',
                    borderRadius: '4px',
                    border: '1px solid var(--border)',
                    backgroundColor: isBooked ? '#334155' : isSelected ? 'var(--primary)' : 'var(--bg-card)',
                    color: isBooked ? '#64748b' : isSelected ? 'white' : 'var(--text-muted)',
                    cursor: isBooked ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    transition: 'all 0.2s'
                }}
            >
                {row}{colLabel}
            </button>
        );
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
            padding: '2rem',
            background: 'rgba(0,0,0,0.2)',
            borderRadius: 'var(--radius)',
            maxWidth: '300px',
            margin: '0 auto'
        }}>
            <div style={{
                width: '100%',
                textAlign: 'center',
                marginBottom: '1rem',
                padding: '0.5rem',
                background: '#334155',
                borderRadius: '4px',
                color: '#94a3b8',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
            }}>
                Driver
            </div>

            {Array.from({ length: rows }).map((_, r) => {
                const rowNum = r + 1;
                return (
                    <div key={rowNum} style={{ display: 'flex', gap: '20px' }}>
                        <div style={{ display: 'flex', gap: '4px' }}>
                            {renderSeat(rowNum, 0)}
                            {renderSeat(rowNum, 1)}
                        </div>
                        <div style={{ display: 'flex', gap: '4px' }}>
                            {renderSeat(rowNum, 2)}
                            {renderSeat(rowNum, 3)}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default SeatGrid;
