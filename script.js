function pesan(namaHewan){

    let nomor = "6281289837996";

    let pesan =
`Halo Wildan Farm 👋

Saya tertarik untuk membeli:

${namaHewan}

Boleh minta informasi lebih lengkap mengenai harga, berat, dan pengiriman?

Terima kasih 🙏`;

    let url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

    window.open(url, '_blank');
}