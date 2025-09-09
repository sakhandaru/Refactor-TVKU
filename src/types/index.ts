// src/types/index.ts

// Tipe ini diambil dan disesuaikan dari src/app/types.ts di proyek baseline

export interface Kategori {
  id: number;
  nama_kategori: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface Berita {
  id: number;
  judul: string;
  slug: string;
  isi_berita: string;
  gambar: string;
  penulis: string;
  id_kategori: number;
  created_at: string; // ISO date string
  updated_at: string;
  kategori: Kategori;
}

export interface Program {
  id: number;
  nama_program: string;
  slug: string;
  deskripsi: string;
  thumbnail: string;
  jadwal_tayang: string; // Misalkan ada jadwal tayang
  created_at: string;
  updated_at: string;
}

export interface Iklan {
    id: number;
    nama_iklan: string;
    gambar: string;
    link: string;
    status: number;
    created_at: string;
    updated_at: string;
}

// Tipe umum untuk response API yang memiliki paginasi
export interface PaginatedResponse<T> {
  data: T[];
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
}

export interface Slide {
  id: number;
  judul: string;
  sub_judul: string;
  gambar: string; // URL gambar slide
  link_berita: string; // URL tujuan saat slide di-klik
}