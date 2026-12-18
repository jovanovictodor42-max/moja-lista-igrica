import { igrice } from './podaci.js'
let mojeigrice = JSON.parse(localStorage.getItem("igrice")) || igrice;

const kontejner = document.getElementById("lista-igrica")
const dugme = document.querySelector(".dodaj-btn")
const ulaz = document.getElementById("ulaz")
const cenaulaz = document.getElementById("cena-ulaz")

function prikaziigrice(niz){
    kontejner.innerHTML = ""
    niz.forEach((igrica, index) => {
        kontejner.innerHTML += `
        <div class="kartica">
        <h3>${igrica.naziv}</h3>
        <p>Cena: ${igrica.cena}</p>
        <button class="obrisi-btn" data-index="${index}">Obriši</button>
        </div>`
    })
    document.querySelectorAll(".obrisi-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const indeks = btn.dataset.index;       // Uzima redni broj te kartice
    mojeigrice.splice(indeks, 1);           // Briše 1 element sa tog mesta iz niza
    localStorage.setItem("igrice", JSON.stringify(mojeigrice)); // Ažurira memoriju
    prikaziigrice(mojeigrice);              // Ponovo crta osvežene kartice
  });
});

}
prikaziigrice(mojeigrice)
dugme.addEventListener("click", function(){
    if (ulaz.value === "" || cenaulaz.value === "") return;
    mojeigrice.push({ naziv: ulaz.value, cena: Number(cenaulaz.value)})
    localStorage.setItem("igrice", JSON.stringify(mojeigrice));
    prikaziigrice(mojeigrice)
    ulaz.value = "";
    cenaulaz.value = "";
})