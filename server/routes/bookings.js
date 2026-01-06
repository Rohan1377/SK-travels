import express from 'express';
import Booking from '../models/Booking.js';

const router = express.Router();

// GET all booked seats (to disable them on frontend)
router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find({}, 'seats');
        // Flatten array of arrays: [['1A'], ['2B', '2C']] -> ['1A', '2B', '2C']
        const bookedSeats = bookings.flatMap(b => b.seats);
        res.json(bookedSeats);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET full booking details (Admin)
router.get('/details', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ bookingDate: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE booking
router.delete('/:id', async (req, res) => {
    try {
        const deletedBooking = await Booking.findByIdAndDelete(req.params.id);
        if (!deletedBooking) return res.status(404).json({ message: 'Booking not found' });
        res.json({ message: 'Booking deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE booking details
router.put('/:id', async (req, res) => {
    try {
        const updatedBooking = await Booking.findByIdAndUpdate(
            req.params.id,
            { $set: { passenger: req.body.passenger } }, // Only update passenger for now
            { new: true }
        );
        res.json(updatedBooking);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// POST new booking
router.post('/', async (req, res) => {
    const { passenger, seats, totalPrice } = req.body; // Keep existing POST logic

    try {
        // Optional: Check if seats are already booked before saving
        const existingBookings = await Booking.find({ seats: { $in: seats } });
        if (existingBookings.length > 0) {
            return res.status(400).json({ message: 'One or more seats are already booked.' });
        }

        const newBooking = new Booking({
            passenger,
            seats,
            totalPrice
        });

        const savedBooking = await newBooking.save();
        res.status(201).json(savedBooking);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

export default router;
