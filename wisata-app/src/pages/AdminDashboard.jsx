import React from "react";

const AdminDashboard = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Ringkasan Explore Palwmbang</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">Total Pengguna</p>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2">1.250</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">Pendapatan Bulan Ini</p>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2">Rp48.500.000</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">Pesanan Baru</p>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2">84</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-800">Daftar Aktivitas Terbaru</h3>
                    <input
                        type="text"
                        placeholder="Cari nama atau status..."
                        className="border rounded-lg px-3 py-1.5 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                <th className="py-3 px-4">Nama</th>
                                <th className="py-3 px-4">Aktivitas</th>
                                <th className="py-3 px-4">Tanggal</th>
                                <th className="py-3 px-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                            <tr>
                                <td className="py-3 px-4 font-medium">Budi Santoso</td>
                                <td className="py-3 px-4">Pembayaran Invoice</td>
                                <td className="py-3 px-4">01 Des 2026</td>
                                <td className="py-3 px-4">
                                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">Aktif</span>
                                </td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium">Siti Rahma</td>
                                <td className="py-3 px-4">Update Profil Akun</td>
                                <td className="py-3 px-4">01 Des 2026</td>
                                <td className="py-3 px-4">
                                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">Aktif</span>
                                </td>
                            </tr>
                            <tr>
                                <td className="py-3 px-4 font-medium">Andi Wijaya</td>
                                <td className="py-3 px-4">Pengajuan Refund #089</td>
                                <td className="py-3 px-4">30 Nov 2026</td>
                                <td className="py-3 px-4">
                                    <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold">Pending</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;