import React from "react";
import LoginCard from "./LoginCard"; // Kita impor komponen LoginCard
function Hero() {
  return (
    <header className="hero">
      {" "}
      <div className="container hero-container">
        {" "}
        {/* Bagian Kiri: Teks Landing Page */}{" "}
        <div className="hero-text">
          {" "}
          <h1>Ticket Based Maintenance System</h1>{" "}
          <p>
            Buat ticket untuk setiap troubleshoot yang kamu alami, tidak ada
            lagi permasalahan yang menggantung. Setiap ticket dapat ditrack dan
            dikumpulkan laporannya.
          </p>{" "}
          <a href="#features" className="cta-button">
            Pelajari Lebih Lanjut
          </a>{" "}
        </div>{" "}
        {/* Bagian Kanan: Form Login (sebagai Komponen) */} <LoginCard />{" "}
      </div>{" "}
    </header>
  );
}
export default Hero;
