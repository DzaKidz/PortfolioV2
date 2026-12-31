import Image from "next/image";
import Link from "next/link";
import styles from "./Mazseh.module.css";

export default function Mazseh({ english, detail = false }: { english: boolean; detail?: boolean }) {
  const Heading = detail ? "h1" : "h2";

  return (
    <section className={styles.feature} aria-label="Mazseh">
      <div>
        <p className={styles.role}>{english ? "Team project" : "Proyek tim"} · Frontend</p>
        <Heading>Mazseh</Heading>
        <p>{english
          ? "A car rental platform where customers can find a car for their dates and cashiers can manage walk-in bookings."
          : "Aplikasi rental mobil untuk mencari kendaraan sesuai tanggal sewa dan mencatat pesanan yang masuk lewat kasir."}</p>
        <Link className="btn btn-primary" href={detail ? "/contact" : "/portfolio/mazseh"}>
          {detail ? (english ? "Get in touch" : "Hubungi saya") : (english ? "Read case study" : "Lihat studi kasus")}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <figure>
        <Image src="/images/mazseh.png" width={1280} height={710} alt={english ? "Mazseh homepage featuring a Toyota Fortuner" : "Beranda Mazseh dengan pilihan Toyota Fortuner"} />
        <figcaption>{english ? "Homepage preview" : "Pratinjau beranda"} · Laravel / Blade</figcaption>
      </figure>
    </section>
  );
}
