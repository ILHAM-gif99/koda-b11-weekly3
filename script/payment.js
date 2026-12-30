// Menampilkan nama dan gambar
const getMovie = JSON.parse(window.localStorage.getItem("movie"))
const poster = document.getElementById("poster")
poster.src = getMovie.img
poster.className = "poster-pp"

const judulMovie = document.getElementById("jdl_mv")
judulMovie.textContent = getMovie.name


// Memilih payment method
const cardPay = document.querySelectorAll(".card-pay-no")
const iconSelect = document.createElement("img")

cardPay.forEach((card) => {
    const sectDpn = card.querySelector(".cont-pay")
    const iconDpn = sectDpn.querySelector("img")
    card.addEventListener("click", () => {
        cardPay.forEach((cr) => {
            const sectDpn = cr.querySelector(".cont-pay")
            const iconDpn = sectDpn.querySelector("img")
            cr.className = "card-pay-no"
            iconDpn.setAttribute("src", "/img/icon-no-select.png")
        })
        card.className = "card-pay"
        iconDpn.setAttribute("src", "/img/icon-select.png")
        iconSelect.src = "/img/icon-accept.png"
        card.append(iconSelect)
        btn.addEventListener("click", () => {
            const pilih = card.getAttributeNode("id").value
            window.localStorage.setItem("method", JSON.stringify(pilih))
        })
    })
})

// Menampilkan order
const getData = JSON.parse(window.localStorage.getItem("data"))
const seat = getData.seat
const orderSeat = document.getElementById("no_os")

seat.forEach((s) => {
    const seatOrders = document.createElement("p")
    seatOrders.setAttribute("class", "nomor-seat")
    seatOrders.textContent = s
    orderSeat.append(seatOrders)
})

const totalAwal = document.getElementById("total_awal")
const priceAwal = document.getElementById("price_awal")
totalAwal.textContent = "Seats (" + seat.length + "x Rp 40.000)"
priceAwal.textContent = "Rp " + getData.total

const totalPromo = document.getElementById("total_promo")
totalPromo.textContent = "-Rp " + getData.discon

const finalTotal = document.getElementById("full_total")
finalTotal.textContent = "Rp " + getData.finalTotal

const btn = document.getElementById("btn_os")





