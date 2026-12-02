const express = require('express');
const router = express.Router();
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (
        username === process.env.ADMIN_USERNAME &&
        password === process.env.ADMIN_PASSWORD
    ) {
        return res.status(200).json({
            message: 'Admin login successful',
            success: true
        });
    }

    res.status(401).json({
        message: 'Invalid username or password',
        success: false
    });
});

module.exports = router;