import { supabase } from '@/lib/supabase';
import { addBird } from '@/lib/action';

export default async function AdminBirds() {
  const { data: birds } = await supabase.from('birds').select('*');
  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Kelola Stok Burung</h1>
      <form action={addBird} className="mb-10 grid grid-cols-2 gap-4">
        <input name="name" placeholder="Nama Burung" className="border p-2" />
        <input name="species" placeholder="Spesies" className="border p-2" />
        <input name="price" type="number" placeholder="Harga" className="border p-2" />
        <input name="stock" type="number" placeholder="Stok" className="border p-2" />
        <input name="image_url" placeholder="URL Gambar" className="border p-2 col-span-2" />
        <button className="bg-blue-600 text-white p-2 col-span-2">Tambah Burung</button>
      </form>
    </div>
  );
}