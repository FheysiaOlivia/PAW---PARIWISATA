const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
    {
        nama: {
            type: String,
            required: [true, 'Nama destinasi wajib diisi'],
            trim: true,
        },
        dekripsi: {
            type: String,
            required: [true, 'Deskripsi destinasi wajib diisi'],
        },
        kategori: {
            type: String,
            required: [true, 'Kategori wajib diisi'],
            enum: ['Wisata Ikonik', 'Wisata Sejarah', 'Wisata Religi', 'Wisata Alam', 'Wisata Kuliner'],
        },
        alamat: {
            type: String,
            required: [true, 'Alamat lokasi wajib diisi'],
        },
        hargaTiket: {
            type: Number,
            required: [true, 'Harga tiket wajib diisi'],
            default: 0,
        },
        jamOperasional: {
            type: String,
            default: '08:00 - 17:00 WIB',
        },
        foto: {
            type: String,
            default: '/images/default-destination.jpg',
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Destination', destinationSchema);
