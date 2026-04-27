'use client';

import { createClientComponent } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { buyBird } from '@/lib/action';

const supabase = createClientComponent();

export default function Catalog() {
  const [birds, setBirds] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [buyingBirdId, setBuyingBirdId] = useState(null);
  const [buyError, setBuyError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      // Check user session
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/auth/login');
        return;
      }
      setUser(user);

      // Fetch birds
      const { data: birdsData } = await supabase.from('birds').select('*');
      setBirds(birdsData || []);
      setLoading(false);
    };

    fetchData();
  }, [router]);

  async function handleBuyBird(birdId) {
    setBuyingBirdId(birdId);
    setBuyError('');
    
    try {
      const result = await buyBird(birdId, user?.id);
      if (result?.error) {
        setBuyError(result.error);
      } else {
        alert('Pembelian berhasil!');
      }
    } catch (err) {
      setBuyError('Terjadi kesalahan saat membeli');
    } finally {
      setBuyingBirdId(null);
    }
  }

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-8">Katalog Burung</h1>
      {buyError && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {buyError}
        </div>
      )}
      <div className="grid grid-cols-4 gap-6">
        {birds?.map(b => (
          <div key={b.id} className="border p-4 rounded-lg shadow hover:shadow-lg">
            <img src={b.image_url} alt={b.name} className="h-40 w-full object-cover rounded" />
            <h3 className="font-bold mt-2">{b.name}</h3>
            <p className="text-sm text-gray-600">{b.species}</p>
            <p className="font-semibold text-lg mt-2">Rp {b.price?.toLocaleString()}</p>
            <p className="text-sm text-gray-500">Stok: {b.stock}</p>
            <button 
              onClick={() => handleBuyBird(b.id)}
              disabled={buyingBirdId === b.id}
              className={`w-full py-2 mt-3 rounded font-semibold transition ${
                buyingBirdId === b.id
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {buyingBirdId === b.id ? 'Membeli...' : 'Beli'}
            </button>
          </div>
        ))}
      </div>
      {birds.length === 0 && (
        <div className="text-center py-10">
          <p className="text-gray-500">Tidak ada burung tersedia</p>
        </div>
      )}
    </div>
  );
}