document.addEventListener('DOMContentLoaded', () => {
    const statusEl = document.getElementById('statustoko');

    const jamsekarang = new Date().getHours();

    if (jamsekarang >= 9 && jamsekarang <= 21) {
        statusEl.textContent = '🟢 Toko Buka';
    } else {
        statusEl.textContent = '🔴 Toko Tutup';
    }
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('orderForm');
  const pesan = document.getElementById('pesan');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // hentikan reload

    const nama = document.getElementById('nama').value.trim();
    const produk = document.getElementById('produk').value.trim();
    const jumlah = document.getElementById('jumlah').value.trim();

    if (nama === '' || produk === '' || jumlah === '') {
        alert('semua field wajib diisi');
        return;
    }

    const pesan = `Halo, Saya ${nama}.` Ingin Pesan ${produk} sebanyak ${jumlah}.`;`

    const nomorWA = '6289685885363';
    const url = `https://wa.me/${nomorWA}`?text=${encoudeURIComponent(Pesan)}`;`
    
    window.open(url, '_blank');
  });
});