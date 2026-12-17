
export function getWhatsAppUrl(message) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(
    /\D/g,
    ""
  );

  if (!number || number.length < 10) {
    return null;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function createBookingMessage(serviceName) {
  return [
    "Halo Aura Madani Care, saya ingin memesan layanan homecare.",
    "",
    "Nama Pasien:",
    `Layanan/Paket: ${serviceName}`,
    "Tanggal Pelayanan:",
    "Jam Pelayanan:",
    "Alamat Lengkap:",
    "Shareloc (opsional):",
    "",
    "Saya memahami bahwa pemesanan harus dilakukan minimal H-1 sebelum jadwal pelayanan.",
    "",
    "Mohon konfirmasi ketersediaan jadwal, cakupan wilayah, dan biaya layanan.",
    "",
    "Terima kasih.",
  ].join("\n");
}
