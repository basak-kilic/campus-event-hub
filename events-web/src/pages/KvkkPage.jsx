import { Link } from "react-router-dom";

export default function KvkkPage() {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "32px",
        backgroundColor: "#1e293b",
        color: "#e2e8f0",
        borderRadius: "12px",
        border: "1px solid #334155",
        lineHeight: 1.6,
      }}
    >
      <h1 style={{ color: "#ffffff", marginTop: 0 }}>
        KVKK Aydınlatma Metni
      </h1>
      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında,{" "}
        <strong>Campus Event Hub</strong> platformu olarak kişisel verilerinizin
        güvenliğine önem veriyoruz.
      </p>

      <h2 style={{ color: "#f8fafc", fontSize: "18px", marginTop: "24px" }}>
        1. İşlenen Kişisel Veriler ve İşleme Amaçları
      </h2>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          <strong>Kimlik ve İletişim Bilgileri (Ad, E-posta):</strong> Kullanıcı
          hesabı oluşturma, giriş yapma ve etkinlik sahipliğini doğrulama
          amaçlarıyla işlenir.
        </li>
        <li>
          <strong>Kimlik Doğrulama Verileri (Şifrelenmiş Parola / Hash):</strong>{" "}
          Parolalarınız düz metin olarak değil, <code>bcryptjs</code> ile
          şifrelenmiş (hash) biçimde güvenle saklanır.
        </li>
        <li>
          <strong>Etkinlik Kayıtları:</strong> Platform üzerinde oluşturduğunuz
          veya düzenlediğiniz etkinlik verilerinin yönetilmesi amacıyla tutulur.
        </li>
      </ul>

      <h2 style={{ color: "#f8fafc", fontSize: "18px", marginTop: "24px" }}>
        2. Veri Saklama ve Güvenlik
      </h2>
      <p>
        Verileriniz yalnızca platform hizmetlerinin sunulması süresince saklanır
        ve üçüncü kişilerle izniniz olmaksızın paylaşılmaz. Oturum yönetimi JWT
        (JSON Web Token) ile sağlanır.
      </p>

      <h2 style={{ color: "#f8fafc", fontSize: "18px", marginTop: "24px" }}>
        3. KVKK Madde 11 Kapsamındaki Haklarınız
      </h2>
      <p>Veri sahibi olarak aşağıdaki haklara sahipsiniz:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
        <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
        <li>Eksik veya yanlış işlenmiş verilerin düzeltilmesini isteme,</li>
        <li>Şartlar oluştuğunda verilerinizin silinmesini veya yok edilmesini talep etme.</li>
      </ul>

      <h2 style={{ color: "#f8fafc", fontSize: "18px", marginTop: "24px" }}>
        4. İletişim
      </h2>
      <p>
        Kişisel verilerinizle ilgili taleplerinizi proje ekibine{" "}
        <a
          href="mailto:kvkk@campuseventhub.local"
          style={{ color: "#60a5fa", textDecoration: "underline" }}
        >
          kvkk@campuseventhub.local
        </a>{" "}
        adresinden iletebilirsiniz.
      </p>

      <div style={{ marginTop: "28px" }}>
        <Link
          to="/"
          style={{
            display: "inline-block",
            padding: "10px 16px",
            backgroundColor: "#2563eb",
            color: "#ffffff",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}
