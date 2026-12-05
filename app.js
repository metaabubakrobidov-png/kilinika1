
const $ = (id) => document.getElementById(id);

// MOBIL MENU
$("menuBtn").addEventListener("click", () => {
  $("navLinks").classList.toggle("active");
  $("menuBtn").innerHTML = $("navLinks").classList.contains("active")
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    $("navLinks").classList.remove("active");
    $("menuBtn").innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// YUQORIGA QAYTISH
window.addEventListener("scroll", () => {
  $("topBtn").classList.toggle("show", window.scrollY > 400);
});

$("topBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// MODAL
function showModal(message) {
  $("modalText").textContent = message;
  $("modal").classList.add("show");
}

function closeModal() {
  $("modal").classList.remove("show");
}

$("closeModal").addEventListener("click", closeModal);
$("okModal").addEventListener("click", closeModal);

$("modal").addEventListener("click", e => {
  if (e.target === $("modal")) closeModal();
});

// TELEFON TEKSHIRISH
function validPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

// SANA
const dateField = $("date");

const today = new Date();
const minDate = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateField.min = minDate;

// SHIFOKOR KARTALARI
document.querySelectorAll(".doctor-action").forEach(button => {
  button.addEventListener("click", () => {
    $("doctor").value = button.dataset.doctor;
    $("appointment").scrollIntoView({ behavior: "smooth" });
  });
});

// XONA BRON QILISH
document.querySelectorAll(".book-btn").forEach(button => {
  button.addEventListener("click", () => {
    const room = button.dataset.room;

    $("appointment").scrollIntoView({ behavior: "smooth" });

    showModal(
      room + " tanlandi. Bronni tasdiqlash uchun administrator bilan bog‘laning."
    );
  });
});

// QABULGA YOZILISH
$("appointmentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const data = {
    name: $("fullName").value.trim(),
    phone: $("phone").value.trim(),
    age: Number($("age").value),
    doctor: $("doctor").value,
    date: $("date").value,
    time: $("time").value,
    message: $("message").value.trim()
  };

  if (!data.name || !data.phone || !data.doctor ||
      !data.date || !data.time || !data.age) {
    showModal("Barcha kerakli maydonlarni to‘ldiring.");
    return;
  }

  if (!validPhone(data.phone)) {
    showModal("Telefon raqamini to‘g‘ri kiriting.");
    return;
  }

  if (data.age < 1 || data.age > 120) {
    showModal("Yoshingizni to‘g‘ri kiriting.");
    return;
  }

  if (data.date < minDate) {
    showModal("O‘tgan sanani tanlash mumkin emas.");
    return;
  }

  try {
    const list = JSON.parse(
      localStorage.getItem("clinicAppointments") || "[]"
    );

    list.push(data);
    localStorage.setItem("clinicAppointments", JSON.stringify(list));

    const message = data.age <= 12
      ? "Arizangiz saqlandi. 12 yoshgacha bo‘lgan bolalar uchun bepul xizmatlar shartlarini administrator bilan aniqlashtiring."
      : "Arizangiz saqlandi. Administrator qabul vaqtini tasdiqlashi kerak.";

    showModal(message);
    this.reset();
  } catch {
    showModal("Ma'lumotni saqlashda xatolik yuz berdi.");
  }
});

// PAROLSIZ RO‘YXATDAN O‘TISH
$("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const user = {
    name: $("regName").value.trim(),
    surname: $("regSurname").value.trim(),
    phone: $("regPhone").value.trim()
  };

  if (!user.name || !user.surname || !user.phone) {
    showModal("Barcha maydonlarni to‘ldiring.");
    return;
  }

  if (!validPhone(user.phone)) {
    showModal("Telefon raqamini to‘g‘ri kiriting.");
    return;
  }

  try {
    const users = JSON.parse(
      localStorage.getItem("clinicUsers") || "[]"
    );

    if (users.some(item => item.phone === user.phone)) {
      showModal("Bu telefon raqami avval ro‘yxatdan o‘tgan.");
      return;
    }

    users.push(user);
    localStorage.setItem("clinicUsers", JSON.stringify(users));

    showModal("Tabriklaymiz, " + user.name +
      "! Ro‘yxatdan muvaffaqiyatli o‘tdingiz.");

    this.reset();
  } catch {
    showModal("Saqlashda xatolik yuz berdi.");
  }
});

// GALEREYA RASMLARINI KATTALASHTIRISH
const viewer = $("imageViewer");
const largeImage = $("largeImage");

document.querySelectorAll(".gallery-grid img, .photo-grid img").forEach(img => {
  img.addEventListener("click", () => {
    largeImage.src = img.src;
    largeImage.alt = img.alt;
    viewer.classList.add("show");
  });
});

function closeImage() {
  viewer.classList.remove("show");
}

$("closeImage").addEventListener("click", closeImage);

viewer.addEventListener("click", e => {
  if (e.target === viewer) closeImage();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeImage();
    closeModal();
  }
});

// RASM XATOLARI
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.alt = "Rasm yuklanmadi";
    img.style.background = "#eaf5fc";
  });
});
