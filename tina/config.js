import { defineConfig } from "tinacms";

export default defineConfig({
  branch:   "main",
  clientId: "b24a7f16-2b83-42d5-93fa-9a896a5051b3",
  token:    "2e23a6f5f8dc6269254640ede8472de0ec8d0792",

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },

  media: {
    tina: {
      mediaRoot:   "uploads",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [

      // ── KATALOG PRODUK ──────────────────────────────────
      {
        name:   "produk",
        label:  "🛏️ Katalog Produk",
        path:   "content/produk",
        format: "md",
        ui: {
          filename: {
            readonly: false,
            slugify: (v) =>
              (v?.nama_produk || "produk-baru")
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, ""),
          },
        },
        fields: [
          {
            type: "string", name: "nama_produk", label: "Nama Produk", required: true,
          },
          {
            type: "string", name: "kategori", label: "Kategori",
            options: ["Sprei","Bedcover","Sarung Bantal","Sarung Guling","Set Lengkap"],
          },
          {
            type: "string", name: "bahan", label: "Bahan",
            options: ["Embos","Mikrotek","Katun Lokal","Cotton","Tencel","Polyester"],
          },
          {
            type: "string", name: "ukuran", label: "Ukuran Tersedia",
            ui: { description: "Pisahkan dengan koma. Contoh: 90x200, 120x200, 160x200" },
          },
          {
            type: "number", name: "harga_mulai", label: "Harga Mulai (Rp)",
          },
          {
            type: "number", name: "harga_normal", label: "Harga Normal/Coret (Rp, opsional)",
          },
          {
            type: "image", name: "foto_utama", label: "Foto Utama Produk",
          },
          {
            type: "string", name: "deskripsi", label: "Deskripsi Singkat",
            ui: { component: "textarea" },
          },
          {
            type: "string", name: "stok", label: "Status Stok",
            options: [
              { label: "✅ Ready",  value: "ready"  },
              { label: "⏳ Indent", value: "indent" },
              { label: "❌ Habis",  value: "habis"  },
            ],
          },
          {
            type: "boolean", name: "best_seller", label: "⭐ Tampilkan sebagai Best Seller?",
          },
          {
            type: "boolean", name: "aktif", label: "👁️ Tampilkan di website?",
            ui: { description: "Nonaktifkan untuk menyembunyikan produk dari katalog" },
          },
        ],
      },

      // ── ARTIKEL BLOG ────────────────────────────────────
      {
        name:   "blog",
        label:  "📝 Artikel Blog",
        path:   "content/blog",
        format: "md",
        ui: {
          filename: {
            readonly: false,
            slugify: (v) =>
              (v?.judul || "artikel-baru")
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, ""),
          },
        },
        fields: [
          {
            type: "string", name: "judul", label: "Judul Artikel", required: true,
          },
          {
            type: "string", name: "kategori", label: "Kategori",
            options: ["Tips & Perawatan","Inspirasi Kamar","Info Produk","Promo"],
          },
          {
            type: "image", name: "foto_sampul", label: "Foto Sampul Artikel",
          },
          {
            type: "string", name: "excerpt", label: "Ringkasan (1–2 kalimat)",
            ui: { component: "textarea" },
          },
          {
            type: "datetime", name: "tanggal", label: "Tanggal Publikasi",
          },
          {
            type: "boolean", name: "published", label: "🚀 Publish? (tampil di website)",
          },
          {
            type: "rich-text", name: "body", label: "Isi Artikel", isBody: true,
          },
        ],
      },

    ],
  },
});
