import { supabase } from '@/lib/supabase';
import { buyBird } from '@/lib/action';

export default async function Catalog() {
  const { data: birds } = await supabase.from('birds').select('*');
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="p-10 grid grid-cols-4 gap-6">
      {birds?.map(b => (
        <div key={b.id} className="border p-4 rounded-lg">
          <img src={b.image_url} className="h-40 w-full object-cover" />
          <h3 className="font-bold">{b.name}</h3>
          <p>Rp {b.price.toLocaleString()}</p>
          <form action={buyBird.bind(null, b.id, user?.id)}>
            <button className="bg-green-600 text-white w-full py-2 mt-2">Beli</button>
          </form>
        </div>
      ))}
    </div>
  );
}