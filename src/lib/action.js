// src/lib/action.js
'use server'

import { supabase } from './supabase';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

/**
 * Handle Login
 * Setelah berhasil, otomatis mengarahkan ke /user
 */
export async function handleLogin(formData) {
  const email = formData.get('email');
  const password = formData.get('password');

  if (!email || !password) {
    return { error: "Email dan Password wajib diisi" };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  // Membersihkan cache agar perubahan status login terdeteksi di Navbar
  revalidatePath('/', 'layout');
  
  // Mengarahkan ke halaman katalog
  redirect('/user');
}

/**
 * Handle Signup
 * Mengirim username ke metadata agar bisa diambil oleh Database Trigger
 */
export async function handleSignup(formData) {
  const email = formData.get('email');
  const password = formData.get('password');
  const username = formData.get('username');

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username: username, // Data ini akan masuk ke public.profiles via Trigger SQL
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  redirect('/auth/login');
}

// Fungsi lainnya (Tetap dipertahankan)
export async function addBird(formData) {
  const rawData = {
    name: formData.get('name'),
    species: formData.get('species'),
    price: parseFloat(formData.get('price')),
    stock: parseInt(formData.get('stock')),
    image_url: formData.get('image_url'),
  };

  await supabase.from('birds').insert([rawData]);
  revalidatePath('/admin/birds');
}

export async function buyBird(birdId, userId) {
  await supabase.from('transactions').insert([{ 
    user_id: userId, 
    bird_id: birdId,
    status: 'Pending' 
  }]);
  revalidatePath('/profile');
}