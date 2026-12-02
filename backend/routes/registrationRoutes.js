const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Registration = require('../models/Registration');
const Event = require('../models/Event');

router.post('/', async (req, res) => {
    try {
        const { name, email, department, year, event } = req.body;

        if (!name || !email || !department || !year || !event) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return res.status(400).json({
                message: 'Please enter a valid email address'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(event)) {
            return res.status(400).json({
                message: 'Invalid event ID'
            });
        }

        const existingEvent = await Event.findById(event);

        if (!existingEvent) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        const newRegistration = new Registration({
            name: name.trim(),
            email: email.trim(),
            department: department.trim(),
            year: year.trim(),
            event
        });

        const savedRegistration = await newRegistration.save();

        res.status(201).json(savedRegistration);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const registrations = await Registration.find()
            .populate('event', 'title date');

        res.status(200).json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/event/:eventId', async (req, res) => {
    try {
        const registrations = await Registration.find({
            event: req.params.eventId
        }).populate('event', 'title date');

        res.status(200).json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;

        if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
            return res.status(400).json({
                message: 'Invalid registration status'
            });
        }

        const updatedRegistration = await Registration.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedRegistration) {
            return res.status(404).json({
                message: 'Registration not found'
            });
        }

        res.status(200).json(updatedRegistration);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deletedRegistration = await Registration.findByIdAndDelete(
            req.params.id
        );

        if (!deletedRegistration) {
            return res.status(404).json({
                message: 'Registration not found'
            });
        }

        res.status(200).json({
            message: 'Registration deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
