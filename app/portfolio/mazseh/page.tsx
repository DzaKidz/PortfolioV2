"use client";

import Link from "next/link";
import Mazseh from "@/components/Mazseh";
import { useLanguage } from "@/lib/i18n";

export default function MazsehCase() {
  const { lang } = useLanguage();
  const english = lang === "en";

  return (
    <main className="container" style={{ paddingBlock: "7rem" }}>
      <Link href="/portfolio">← {english ? "All projects" : "Semua karya"}</Link>
      <Mazseh english={english} detail />
      <article style={{ maxWidth: "64ch", margin: "0 auto", lineHeight: 1.8 }}>
        <h2 className="text-3xl font-bold mb-3">{english ? "My frontend role" : "Peran saya di frontend"}</h2>
        <p>{english
          ? "I worked on the interface with the Mazseh team. The homepage pairs a vehicle photo with a direct path to the catalogue. A visitor can go straight from seeing a Fortuner to checking rental options."
          : "Saya mengerjakan antarmuka bersama tim Mazseh. Di beranda, foto mobil berdampingan dengan tombol menuju katalog. Pengunjung yang tertarik pada Fortuner bisa langsung menelusuri pilihan sewa."}</p>
        <h2 className="text-3xl font-bold mt-8 mb-3">{english ? "What if two bookings overlap?" : "Bagaimana kalau jadwal sewa bentrok?"}</h2>
        <p>{english
          ? "A customer books a car online for the weekend. A second customer walks in asking for the same vehicle on Saturday. Both channels need the same availability data."
          : "Seorang pelanggan memesan mobil lewat web untuk akhir pekan. Lalu pelanggan lain datang ke kasir dan meminta unit yang sama untuk hari Sabtu. Kedua jalur pemesanan perlu mengacu pada jadwal yang sama."}</p>
        <p className="mt-4">{english
          ? "Mazseh checks the rental dates against existing bookings. The cashier can offer a different car or change the dates before completing the transaction."
          : "Mazseh mengecek rentang tanggal sewa terhadap pesanan yang sudah masuk. Kasir bisa menawarkan mobil lain atau mengubah tanggal sebelum melanjutkan transaksi."}</p>
        <h2 className="text-3xl font-bold mt-8 mb-3">{english ? "After pickup" : "Setelah mobil disewa"}</h2>
        <p>{english
          ? "The cashier records pickup and return. The admin can track maintenance expenses alongside rental revenue in the profit report."
          : "Kasir mencatat serah terima dan pengembalian. Admin bisa meninjau biaya perawatan armada bersama pendapatan sewa di laporan laba."}</p>
        <Link className="btn btn-primary mt-8" href="/contact">{english ? "Discuss a web project" : "Diskusikan proyek web"}</Link>
      </article>
    </main>
  );
}
