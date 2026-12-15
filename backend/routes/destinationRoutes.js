const express = require('express');
const router = express.Router();

const {
    getAllDestionations,
    getDestinationById, 
    createDestination, 
    updateDestination, 
    deleteDestination 
} = require('../controllers/destinationController');

// Router endpoint
router.route('/')
    .get(getAllDestionations)
    .post(createDestination);

router.route('/:id')
    .get(getDestinationById)
    .put(updateDestination)
    .delete(deleteDestination);
    
module.exports = router;    