import { useState, useEffect } from 'react';
import { Clock, User, Phone, Mail, Bus, Trash2, Edit2, Save, X } from 'lucide-react';

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = () => {
        fetch('http://localhost:5000/api/bookings/details')
            .then(res => res.json())
            .then(data => setBookings(data))
            .catch(err => console.error("Error fetching bookings:", err));
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this booking?")) return;

        try {
            const res = await fetch(`http://localhost:5000/api/bookings/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setBookings(bookings.filter(b => b._id !== id));
            } else {
                alert("Failed to delete booking");
            }
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    const startEdit = (booking) => {
        setEditingId(booking._id);
        setEditForm({ ...booking.passenger });
    };

    const handleUpdate = async (id) => {
        try {
            const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ passenger: editForm })
            });

            if (res.ok) {
                setEditingId(null);
                fetchBookings(); // Refresh to get updated data
            } else {
                alert("Failed to update booking");
            }
        } catch (err) {
            console.error("Update error:", err);
        }
    };

    return (
        <div className="container animate-fade-in">
            <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Admin Dashboard - Booking List</h2>

            {bookings.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '3rem' }}>
                    <p>No bookings found.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {bookings.map((booking) => (
                        <div key={booking._id} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
                                {editingId === booking._id ? (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        <input
                                            className="input" style={{ padding: '0.5rem' }}
                                            value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} placeholder="Name"
                                        />
                                        <input
                                            className="input" style={{ padding: '0.5rem' }}
                                            value={editForm.email} onChange={e => setEditForm({ ...editForm, email: e.target.value })} placeholder="Email"
                                        />
                                        <input
                                            className="input" style={{ padding: '0.5rem' }}
                                            value={editForm.phone} onChange={e => setEditForm({ ...editForm, phone: e.target.value })} placeholder="Phone"
                                        />
                                    </div>
                                ) : (
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <User size={16} color="var(--primary)" />
                                            <span style={{ fontWeight: '600' }}>{booking.passenger.name}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                            <Mail size={14} /> {booking.passenger.email}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                            <Phone size={14} /> {booking.passenger.phone}
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                        <Bus size={16} color="var(--primary)" />
                                        <span style={{ fontWeight: '600' }}>Seats: {booking.seats.join(', ')}</span>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                        Total: <span style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>₹{booking.totalPrice}</span>
                                    </div>
                                </div>

                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Clock size={14} />
                                        {new Date(booking.bookingDate).toLocaleString()}
                                    </div>
                                    <div style={{ marginTop: '0.25rem', fontSize: '0.75rem' }}>ID: {booking._id.slice(-6).toUpperCase()}</div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {editingId === booking._id ? (
                                    <>
                                        <button onClick={() => handleUpdate(booking._id)} className="btn" style={{ background: 'var(--success)', color: 'white', padding: '0.5rem' }} title="Save">
                                            <Save size={18} />
                                        </button>
                                        <button onClick={() => setEditingId(null)} className="btn" style={{ background: '#334155', color: 'white', padding: '0.5rem' }} title="Cancel">
                                            <X size={18} />
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => startEdit(booking)} className="btn" style={{ background: 'var(--primary)', color: 'white', padding: '0.5rem' }} title="Edit">
                                            <Edit2 size={18} />
                                        </button>
                                        <button onClick={() => handleDelete(booking._id)} className="btn" style={{ background: 'var(--danger)', color: 'white', padding: '0.5rem' }} title="Delete">
                                            <Trash2 size={18} />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BookingList;
