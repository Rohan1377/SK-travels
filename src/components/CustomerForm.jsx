import { useState } from 'react';

const CustomerForm = ({ selectedCount, onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });

    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Invalid email address';
        if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Phone must be 10 digits';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    return (
        <div className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Passenger Details</h3>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label className="label">Full Name</label>
                    <input
                        type="text"
                        className="input"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                    />
                    {errors.name && <div className="error-msg">{errors.name}</div>}
                </div>

                <div className="input-group">
                    <label className="label">Email Address</label>
                    <input
                        type="email"
                        className="input"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                    />
                    {errors.email && <div className="error-msg">{errors.email}</div>}
                </div>

                <div className="input-group">
                    <label className="label">Phone Number</label>
                    <input
                        type="tel"
                        className="input"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="9876543210"
                        maxLength={10}
                    />
                    {errors.phone && <div className="error-msg">{errors.phone}</div>}
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '1rem' }}
                >
                    Confirm Booking ({selectedCount} Seats)
                </button>
            </form>
        </div>
    );
};

export default CustomerForm;
