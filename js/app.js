
// 1. Senarai menu: setiap item ada nama dan harga
const menu = [
  { nama: 'Nasi Lemak Biasa', harga: 3.00 },
  { nama: 'Mi Goreng', harga: 3.00 },
  { nama: 'Roti Canai', harga: 1.50 },
  { nama: 'Teh Ais', harga: 3.00 },
  { nama: 'Milo Ais', harga: 3.00 },
];

// 2. Papar tarikh hari ini dalam Bahasa Melayu
const hariIni = new Date().toLocaleDateString('ms-MY', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

document.querySelector('#tarikh').textContent = hariIni;

// 3. Untuk setiap item menu, cipta satu kad dan masukkan ke dalam senarai
const senarai = document.querySelector('#senarai-menu');

for (const item of menu) {
  const li = document.createElement('li');
  li.className = 'kad-menu';

  const nama = document.createElement('span');
  nama.textContent = item.nama;

  const harga = document.createElement('span');
  harga.className = 'harga';
  harga.textContent = 'RM' + item.harga.toFixed(2);

  li.append(nama, harga);
  senarai.append(li);
}

console.log('App Kantin KVKS sedia. Bilangan menu:', menu.length);


// Daftar Service Worker
if ('serviceWorker' in navigator) {

  window.addEventListener('load', () => {

    navigator.serviceWorker.register('./sw.js')

      .then((registration) => {
        console.log(
          'PWA berjaya didaftarkan:',
          registration.scope
        );
      })

      .catch((error) => {
        console.log(
          'Pendaftaran PWA gagal:',
          error
        );
      });

  });

}

