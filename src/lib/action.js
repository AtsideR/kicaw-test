'use server'

import { supabase } from './supabase';
import { revalidatePath } from 'next/cache';

export async function addBird(formData) {
  // Ambil data dari form
  const name = formData.get('name');
  const species = formData.get('species');
  const price = parseFloat(formData.get('price'));
  const stock = parseInt(formData.get('stock'));
  const imageFile = formData.get('image_file'); 

  // 1. Validasi Ukuran File (Max 10MB)
  if (imageFile && imageFile.size > 10 * 1024 * 1024) {
    return { success: false, error: "File terlalu besar. Maksimal 10MB." };
  }

  let imageUrl = '';

  try {
    // 2. Proses Upload Gambar ke Storage
    if (imageFile && imageFile.size > 0) {
      const fileName = `${Date.now()}-${imageFile.name.replace(/\s+/g, '-')}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('bird-images')
        .upload(fileName, imageFile);

      if (uploadError) throw new Error("Gagal upload gambar: " + uploadError.message);

      const { data: publicUrlData } = supabase.storage
        .from('bird-images')
        .getPublicUrl(fileName);
      
      imageUrl = publicUrlData.publicUrl;
    }

    // 3. Simpan ke Database
    // Kita HANYA mengirimkan kolom yang diperlukan. 
    // ID dan Created_at akan diisi otomatis oleh database.
    const { error: dbError } = await supabase.from('birds').insert([
      {
        name: name,
        species: species,
        price: price,
        stock: stock,
        image_url: imageUrl // Pastikan nama kolom di DB adalah image_url
      }
    ]);

    if (dbError) {
      console.error("DB Insert Error:", dbError);
      throw new Error("Gagal simpan ke Tabel: " + dbError.message);
    }

    // 4. Update tampilan katalog
    revalidatePath('/admin/birds');
    revalidatePath('/user');
    
    return { success: true };

  } catch (err) {
    console.error("Action Error:", err.message);
    return { success: false, error: err.message };
  }
}

// Fungsi handleLogin & handleSignup tetap seperti sebelumnya
export async function handleLogin(formData) {
  const email = formData.get('email');
  const password = formData.get('password');
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { success: false, error: error.message };
  revalidatePath('/', 'layout');
  return { success: true };
}