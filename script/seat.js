// Menampilkan nama dan gambar
const getMovie = JSON.parse(window.localStorage.getItem("movie"))
const poster = document.getElementById("poster")
poster.src = getMovie.img
poster.className = "poster-pp"

const judulMovie = document.getElementById("jdl_mv")
judulMovie.textContent = getMovie.name





// Menampilkan seat 
const no_seat = document.getElementById("no_seat")
const hrf = ["A", "B", "C", "D", "E", "F"]
for (let i = 0; i < hrf.length; i++) {
    const huruf = document.createElement("div")
    huruf.setAttribute("class", "hrf")
    huruf.textContent = hrf[i]
    no_seat.appendChild(huruf)
    for (let j = 1; j < 6; j++) {
        const kursi = document.createElement("button")
        kursi.setAttribute("class", "no")
        kursi.setAttribute("type", "submit")
        kursi.setAttribute("id", hrf[i] + [j])
        kursi.textContent = j
        no_seat.append(kursi)
    }
}

const no_seat2 = document.getElementById("no_seat_2")
for (let i = 0; i < 6; i++) {
    for (let j = 6; j < 11; j++) {
        const kursi = document.createElement("button")
        kursi.setAttribute("class", "no")
        kursi.setAttribute("type", "submit")
        kursi.setAttribute("id", hrf[i] + [j])
        no_seat2.append(kursi)
        kursi.textContent = j
    }
}



const noSeat = document.querySelectorAll(".no")
let jmlSeat = []
let dataTotal = {}


// Logika ketika seat di pilih
function seatOrd() {
    noSeat.forEach((seat) => {
        seat.addEventListener("click", () => {
            const selectedSeat = seat.getAttributeNode("id").value
            if (jmlSeat.includes(selectedSeat)) {
                seat.setAttribute("class", "no")
                const index = jmlSeat.indexOf(selectedSeat)
                if (index !== -1) {
                    jmlSeat.splice(index, 1);
                    if (jmlSeat.length === 0) {
                        const desc = document.getElementById("desc_rec")
                        desc.setAttribute("class", "desc-rec")

                        const button = document.getElementById("btn_os")
                        button.setAttribute("class", "btn-order")
                        button.textContent = "Select seats to continue"
                    }
                }
            } else {
                seat.setAttribute("class", "selected")
                jmlSeat.push(selectedSeat)

                const button = document.getElementById("btn_os")
                button.setAttribute("class", "btn-os")
                button.textContent = "Continue to payment"
                button.setAttribute("href", "/screen/payment.html")

                const desc = document.getElementById("desc_rec")
                desc.setAttribute("class", "desc-none")

            }
            price()
            seatNo()
        })
    })

    const button = document.getElementById("btn_os")
    button.addEventListener("click", () => {
        const booking = {
            seat: jmlSeat,
            ...dataTotal
        }
        window.localStorage.setItem("data", JSON.stringify(booking))
    })
}
seatOrd()

// Menampilkan seat yg dipilih
const receipt = document.getElementById("no_os")
function seatNo() {
    const hapus = receipt.querySelectorAll(".nomor-seat")
    hapus.forEach((hps) => {
        hps.remove()
    })
    for (let i = 0; i < jmlSeat.length; i++) {
        const seatOrders = document.createElement("p")
        seatOrders.setAttribute("class", "nomor-seat")
        seatOrders.textContent = jmlSeat[i]
        receipt.append(seatOrders)
    }
}

// Menampilkan total harga beserta diskon
const promo = document.getElementById("code_promo")
let potongan = 0
let nmPromo = ""
promo.addEventListener("input", () => {
    const cek = promo.value.toUpperCase().trim()
    const promoValue = document.getElementById("cont_promo")

    if (cek === "") {
        promoValue.setAttribute("class", "code-promo-none")
    }

    if (cek === "HEMAT15") {
        potongan = 0.15
        nmPromo = cek
        promoValue.setAttribute("class", "code-promo")

    } else if (cek === "POPCORN10") {
        potongan = 0.10
        nmPromo = cek
        promoValue.setAttribute("class", "code-promo")
    } else {
        potongan = 0
        nmPromo = ""
        promoValue.setAttribute("class", "code-promo-none")
    }
    price()
})

function price() {
    const total = document.getElementById("total_awal")
    const price = document.getElementById("price_awal")
    const full = document.getElementById("full_total")
    const code = document.getElementById("code_prm")
    const totalPromo = document.getElementById("total_promo")
    const final = jmlSeat.length * 40000

    const disc = final * potongan
    const finalProm = final - disc
    totalPromo.textContent = "- Rp " + disc
    code.textContent = nmPromo + " applied, saving Rp " + disc
    full.textContent = "Rp " + finalProm

    total.textContent = "Seats " + "(" + jmlSeat.length + "x Rp 40.000)"
    price.textContent = "Rp " + final


    dataTotal = {
        discon: disc,
        namaDisc: nmPromo,
        finalTotal: finalProm,
        total: final
    }
}