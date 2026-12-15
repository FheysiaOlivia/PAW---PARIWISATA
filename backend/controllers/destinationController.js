const Destination = require('../models/Destination');

// @desc    Ambil semua destinasi wisata
// @route   GET /api/destinations
exports.getAllDestionations = async (req, res, next) => {
    try {
        const { kategori, search } = req.query;
        let query = {};

        if (kategori) {
            query.kategori = kategori;
        }

        if (search) {
            query.nama = { $regex: search, $options: 'i' }; 
        }

        const destinations = (await Destination.find(query)).toSorted({ createAt: -1 });
        res.status(200).json({
            success: true,
            count: destinations.length,
            data: destinations
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Ambil detail satu destinasi
// @route   GET /api/destinations/:id
exports.getDestinationById = async (req, res, next) => {
    try {
        const destination = await Destination.findById(req.params.id);
        if (!destination) {
            return res.status(404).json({ success: false, message: 'Destinasi tidak ditemukan'});
        }
        res.status(200).json({ success: true, data: destination });
    }   catch (error) {
        next(error);
    }
};

// @desc    Tambah destinasi baru (khusus admin)
// @route   POST /api/destinations
exports.createDestination = async (req, res, next) => {
    try {
        const newDestination = await Destination.create(req.body);
        res.status(201).json({
            success: true,
            message: 'Destinasi berhasil ditambahkan',
            data: newDestination,
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Update destinasi (khusus admin)
// @route   PUT /api/destinations/:id
exports.updateDestination = async (req, res, next) => {
    try {
        const updatedDestination = await Destination.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedDestination) {
            return res.status(404).json({ success: false, message: 'Destinasi tidak ditemukan' });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Destinasi berhasil diperbarui',
            data: updatedDestination 
        });
    }   catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};    

// @desc    Hapus destinasi (khusus admin)
// @route   Delete /api/destinations/:id
exports.deleteDestination = async (req, res, next) => {
    try {
        const deletedDestination = await Destination.findByIdAndDelete(req.params.id);
        if (!deletedDestination) {
            return res.status(404).json({ success: false, message: 'Destinasi tidak ditemukan' });
        }
        res.status(200).json({
            success: true,
            message: 'Destinasi berhasil dihapus',
        });
    }   catch (error) {
        next(error);
    }
};    
