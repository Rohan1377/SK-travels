import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    passenger: {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true }
    },
    seats: [{ type: String, required: true }],
    totalPrice: { type: Number, required: true },
    bookingDate: { type: Date, default: Date.now }
});

export default mongoose.model('Booking', bookingSchema);
