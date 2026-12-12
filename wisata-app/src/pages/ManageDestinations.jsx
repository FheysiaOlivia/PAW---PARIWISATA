import React, { useState, useEffect } from "react";
import axios from "axios";

const ManageDestinations = () => {
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [currentId, setCurrentId] = useState(null);

    // Form state
    const [formData, setFormData] = useState({
        nama: '',
        kategori: 'Wisata Ikonik',
        alamat: '',
        hargaTiket: '',
        jamOperasional: '08:00 - 17:00 WIB',
        deskripsi: '',
        foto: '',
    });

    // Fetch Data
    const fetchDestinations = async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:5000/api/destinations");
            setDestinations(response.data);
        } catch (error) {
            console.error("Error fetching destinations:", error);
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchDestinations();
    }, []);
    
    const handleChange = (e) => {
        setIsEdit(false);
        setFormData({
            nama: '',
            kategori: '',
            alamat: '',
            hargaTiket: '',
            jamOperasional: '',
            deskripsi: '',
            foto: '',
        });
        setShowForm(true);
    };

    const openModalEdit = (dest) => {
        setIsEdit(true);
        setCurrentId(dest.id);
        setFormData({
            nama: dest.nama,
            kategori: dest.kategori,
            alamat: dest.alamat,
            hargaTiket: dest.hargaTiket,
            jamOperasional: dest.jamOperasional,
            deskripsi: dest.deskripsi,
            foto: dest.foto,
        });
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEdit) {
                await axios.put(`http://localhost:5000/api/destinations/${currentId}`, formData);
            } else {
                await axios.post("http://localhost:5000/api/destinations", formData);
            }
            setShowForm(false);
            fetchDestinations();
        } catch (error) {
            alert("Gagal menyimpan data!");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Apakah Anda ingin menghapus destinasi ini?")) {
            try {
                await axios.delete(`http://localhost:5000/api/destinations/${id}`);
                fetchDestinations();
            } catch (error) {
                alert("Gagal menghapus data!");
            }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Kelola Destinasi Wisata</h2>
            <button
                onClick={openModalTambah}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg shadow-sm transition"
            >
                + Tambah Destinasi
            </button>
            </div>

            // Data Table
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-gray-500">Memuat data...</div>
                ) : (
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                <th className="py-3 px-4">Nama</th>
                                <th className="py-3 px-4">Kategori</th>
                                <th className="py-3 px-4">Harga Tiket</th>
                                <th className="py-3 px-4">Alamat</th>
                                <th className="py-3 px-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                            {destinations.map((dest) => (
                                <tr key={dest.id} className="hover:bg-gray-50">
                                    <td className="py-3 px-4 font-semibold">{dest.nama}</td>
                                    <td className="py-3 px-4">{dest.kategori}</td>
                                    <td className="py-3 px-4">
                                        {dest.hargaTiket === 0 ? 'Gratis' : `Rp ${dest.hargaTiket.toLocaleString('id-ID')}`}
                                    </td>
                                    <td className="py-3 px-4 max-w-xs truncate">{dest.alamat}</td>
                                    <td className="py-3 px-4 text-center space-x-2">
                                        <button
                                            onClick={() => openModalEdit(dest)}
                                            className="px-3 py-1 bg-amber-500 text-white rounded-md hover:bg-amber-600 text-xs font-medium"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(dest.id)}
                                            className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-600 text-xs font-medium"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            // Modal input/edit
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl">
                        <h3 className="text-xl font-bold text-gray-800">{isEdit ? 'Edit Destinasi Wisata' : 'Tambah Destinasi Wisata'}</h3>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="block text-xs font-semibold text-gray-700 mb-1">Nama</label>
                                <input
                                    type="text"
                                    name="nama"
                                    value={formData.nama}
                                    onChange={handleChange}
                                    className=" w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Kategori</label>
                                <select
                                    name="kategori"
                                    value={formData.kategori}
                                    onChange={handleChange}
                                    className=" w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="Wisata Ikonik">Wisata Ikonik</option>
                                    <option value="Wisata Alam">Wisata Sejarah</option>
                                    <option value="Wisata Kuliner">Wisata Religi</option>
                                    <option value="Wisata Budaya">Wisata Alam</option>
                                    <option value="Wisata Budaya">Wisata Kuliner</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Harga Tiket (Rp)</label>
                                <input
                                    type="number"
                                    name="hargaTiket"
                                    value={formData.hargaTiket}
                                    onChange={handleChange}
                                    className=" w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Jam Operasional</label>
                                <input
                                    type="text"
                                    name="jamOperasional"
                                    value={formData.jamOperasional}
                                    onChange={handleChange}
                                    className=" w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Alamat Lokasi</label>
                                <input
                                    type="text"
                                    name="alamat"
                                    value={formData.alamat}
                                    onChange={handleChange}
                                    required
                                    className=" w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">URL Gambar</label>
                                <input
                                    type="text"
                                    name="foto"
                                    value={formData.foto}
                                    onChange={handleChange}
                                    placeholder="https://images.unsplash.com/photo-1448375240586-882707db888b?w=800"
                                    className=" w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Deskripsi Ringkas</label>
                                <textarea
                                    type="text"
                                    name="deskripsi"
                                    value={formData.deskripsi}
                                    onChange={handleChange}
                                    rows="3"
                                    required
                                    className=" w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></textarea>
                            </div>
                            
                            <div className="flex justify-end space-x-2 p-2">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="px-4 py-2 border rounded-lg text-sm text-gray-600 hover:bg-gray-100"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                                >
                                    Simpan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageDestinations;
