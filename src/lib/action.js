'use server'

import { supabase } from './supabase';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function handleLogin(formData) {
  const email = formData.get('email');
  const password = formData.get('password');

  if (!email || !password) {
    return { error: "Email dan Password wajib diisi" };
  }

  // 1. Proses Login ke Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (authError) {
    return { error: authError.message };
  }

  // 2. Ambil data profil untuk mengecek Role (Admin/User)
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', authData.user.id)
    .single();

  // 3. Bersihkan cache agar Navbar terupdate
  revalidatePath('/', 'layout');

  // 4. Logika Pengalihan (Redirect)
  // Jika admin, bisa diarahkan ke dashboard admin, jika user ke katalog/dashboard user
  if (profile?.role === 'admin') {
    redirect('/user'); // Atau ganti ke '/admin/birds' jika ingin langsung ke panel admin
  } else {
    redirect('/user'); // Halaman utama setelah login untuk user biasa
  }
}

export async function handleSignup(formData) {
  const email = formData.get('email');
  const password = formData.get('password');
  const username = formData.get('username');

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username: username,
      },
    },
  });

  if (error) return { error: error.message };
  
  redirect('/auth/login');
}

export async function buyBird(birdId, userId) {
  if (!userId) {
    return { error: 'Silakan login terlebih dahulu' };
  }

  const { error } = await supabase.from('transactions').insert([{
    user_id: userId,
    bird_id: birdId,
    status: 'Pending'
  }]);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/user');
  revalidatePath('/profile');
  return { success: true };
}