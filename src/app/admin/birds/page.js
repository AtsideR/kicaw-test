'use client';

import { addBird } from '@/lib/action';
import { useState, useRef } from 'react';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function AdminBirdsPage() {
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);

  async function handleSubmit(event) {
    event.preventDefault(); // Mencegah reload halaman
    
    setLoading(true);
    setStatus({ type: '', message: '' });

    // Mengambil data dari form secara manual
    const formData = new FormData(event.currentTarget);
    const result = await addBird(formData);

    if (result?.success) {
      setStatus({ type: 'success', message: 'Burung berhasil ditambahkan ke katalog!' });
      
      // FORM HANYA DIRESET JIKA BERHASIL
      formRef.current?.reset(); 
    } else {
      // JIKA GAGAL, DATA TETAP ADA DI INPUT
      setStatus({ type: 'error', message: result?.error || 'Gagal menyimpan data.' });
    }
    
    setLoading(false);

    // Notifikasi hilang otomatis setelah 5 detik
    setTimeout(() => setStatus({ type: '', message: '' }), 5000);
  }

  return (
    <div className="p-8 max-w-4xl mx-auto min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Manajemen Stok</h1>

      {/* NOTIFIKASI TOAST */}
      {status.message && (
        <div className={`fixed top-10 right-5 z-50 flex items-center gap-3 p-4 rounded-2xl shadow-2xl border transition-all ${
          status.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {status.type === 'success' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
          <p className="font-bold">{status.message}</p>
        </div>
      )}
      
      <section className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        <h2 className="text-xl font-bold mb-6 text-blue-700 uppercase tracking-wide">Input Data Burung</h2>
        
        {/* onSubmit menggantikan action untuk kontrol reset manual */}
        <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600">Nama Burung</label>
            <input name="name" type="text" placeholder="ex: Murai Batu Medan" className="border-2 p-3 rounded-xl focus:border-blue-500 outline-none" required />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600">Spesies</label>
            <input name="species" type="text" placeholder="ex: C. malabaricus" className="border-2 p-3 rounded-xl focus:border-blue-500 outline-none" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600">Harga (Rp)</label>
            <input name="price" type="number" placeholder="0" className="border-2 p-3 rounded-xl focus:border-blue-500 outline-none" required />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-600">Stok Awal</label>
            <input name="stock" type="number" placeholder="0" className="border-2 p-3 rounded-xl focus:border-blue-500 outline-none" required />
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-sm font-semibold text-gray-600">Gambar Burung</label>
            <input name="image_file" type="file" accept="image/*" className="border-2 border-dashed p-4 rounded-xl cursor-pointer hover:bg-gray-50 transition" required />
            <p className="text-xs text-gray-400">*Maksimal 10MB</p>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className={`md:col-span-2 flex justify-center items-center gap-2 text-white font-extrabold py-4 rounded-2xl transition shadow-lg ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
            }`}
          >
            {loading ? (
              <><Loader2 className="animate-spin" /> Sedang Memproses...</>
            ) : 'Simpan ke Katalog'}
          </button>
        </form>
      </section>
    </div>
  );
}