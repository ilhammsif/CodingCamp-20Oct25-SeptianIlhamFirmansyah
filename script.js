// Ambil elemen form
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Supaya form tidak langsung terkirim

  // Ambil nilai dari input
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validasi nama
  if (name === "") {
    alert("Please enter your name.");
    return;
  }

  // Validasi email (cek apakah formatnya benar)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    return;
  }

  // Validasi nomor telepon (hanya angka)
  const phonePattern = /^[0-9]+$/;
  if (!phone.match(phonePattern)) {
    alert("Phone number should contain only digits.");
    return;
  }

  // Validasi pesan
  if (message === "") {
    alert("Please enter your message.");
    return;
  }

  // Kalau semua valid → tampilkan pesan sukses
  alert("Thank you! Your message has been sent successfully.");

  // Reset form setelah dikirim
  form.reset();
});
