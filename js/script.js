// ===== TANGGAL HARI INI =====
document.getElementById("current-date").textContent = new Date().toLocaleDateString("id-ID");

// ===== FORM NAMA =====
document.getElementById("startBtn").addEventListener("click", function () {
  const nameInput = document.getElementById("userNameInput").value.trim();
  if (nameInput) {
    document.getElementById("welcome-text").textContent = `Hai ${nameInput}, Selamat Datang di Website Kami!`;
    document.getElementById("welcomeOverlay").style.display = "none";
    document.body.classList.add("loaded");
  } else {
    alert("Harap masukkan nama terlebih dahulu");
  }
});

// ===== FORM MESSAGE US =====
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const birthdate = document.getElementById("birthdate").value;
  const message = document.getElementById("messageInput").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');

  if (!name || !birthdate || !message || !gender) {
    alert("Harap isi semua data!");
    return;
  }

  document.getElementById("result").innerHTML = `
    <h3>Data yang Anda Kirim:</h3>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${new Date(birthdate).toLocaleDateString("id-ID")}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender.value}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;

  document.getElementById("result").style.display = "block";
});
