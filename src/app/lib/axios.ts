// src/app/lib/axios.ts

import axios from 'axios';

const apiClient = axios.create({
  // Ganti dengan URL API backend Anda.
  // Jika Anda belum punya, Anda bisa gunakan URL placeholder untuk sekarang.
  baseURL: 'https://api.example.com/v1', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;