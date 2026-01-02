const btnKontak = document.getElementById("btnKontak");
const kontak = document.getElementById("kontak");

btnKontak.addEventListener("click", () => {
  kontak.scrollIntoView({ behavior: "smooth" });
});
