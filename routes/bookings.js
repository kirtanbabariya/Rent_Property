var express = require('express');
var router = express.Router({ mergeParams: true });
var House = require('../models/house');
var Booking = require('../models/booking');
var middleware = require('../middleware');

// CUSTOMER: show booking form
router.get('/new', middleware.isLoggedIn, function (req, res) {
    House.findById(req.params.id, function (err, foundHouse) {
        if (err || !foundHouse) {
            req.flash('error', 'House not found');
            return res.redirect('back');
        }
        res.render('bookings/new', { house: foundHouse });
    });
});

// CUSTOMER: create booking request
router.post('/', middleware.isLoggedIn, function (req, res) {
    House.findById(req.params.id, function (err, foundHouse) {
        if (err || !foundHouse) {
            req.flash('error', 'House not found');
            return res.redirect('back');
        }

        Booking.create(
            {
                house: foundHouse._id,
                customer: req.user._id,
                fullName: req.body.fullName,
                phone: req.body.phone,
                email: req.body.email,
                startDate: req.body.startDate,
                endDate: req.body.endDate,
                message: req.body.message
            },
            function (err) {
                if (err) {
                    req.flash('error', 'Could not submit booking request');
                    return res.redirect('back');
                }
                req.flash('success', 'Booking request submitted!');
                res.redirect('/houses/' + foundHouse._id);
            }
        );
    });
});

module.exports = router;

