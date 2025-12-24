import React from "react";

function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <h2>Cara Kerja</h2>
        <div className="features-grid">
          <div className="feature-item">
            <h3>1. Daftar Ticket</h3>
            <p>
              Buat ticket untuk setiap troubleshoot yang kamu alami. Isi data
              ticket seperti judul, keluhan, tipe keluhan, jenis keluhan dan
              lokasi.
            </p>
          </div>
          <div className="feature-item">
            <h3>2. Track Ticket</h3>
            <p>
              Track ticket keluhan atau troubleshoot kamu dengan fitur Track
              Ticket, sudah sejauh mana ticket kamu sedang dikerjakan.
            </p>
          </div>
          <div className="feature-item">
            <h3>3. Laporan Otomatis</h3>
            <p>Dapatkan laporan troubleshoot dan keluhan secara fleksibel tanpa repot.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
