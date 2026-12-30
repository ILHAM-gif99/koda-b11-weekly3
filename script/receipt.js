// Menampilkan nama movie
const getMovie = JSON.parse(window.localStorage.getItem("movie"))

const judulMovie = document.getElementById("jdl_mv")
judulMovie.textContent = getMovie.name

// Menampilkan seat dan payment method
const getData = JSON.parse(window.localStorage.getItem("data"))
const getMethod = JSON.parse(window.localStorage.getItem("method"))
const seat = getData.seat
const orderSeat = document.getElementById("no_os")


const finalTotal = document.getElementById("full_to")
finalTotal.textContent = "Rp " + getData.finalTotal

const payMethod = document.getElementById("pay-method")
payMethod.textContent = getMethod.toUpperCase()

seat.forEach((s) => {
    const seatOrders = document.createElement("p")
    seatOrders.setAttribute("class", "nomor-seat")
    seatOrders.textContent = s
    orderSeat.append(seatOrders)
})
const disc = getData.discon
const nmDisc = getData.namaDisc
const fixTotal = document.getElementById("fix_total")
fixTotal.textContent = seat.length + " seats x Rp 40.000 · " + nmDisc.toUpperCase() + " - Rp " + disc

const result = document.getElementById("result")
result.textContent = finalTotal.textContent

const myTick = document.getElementById("my_ticket")

// Upload history ke local storage
myTick.addEventListener("click", () => {
    let history = JSON.parse(window.localStorage.getItem("history")) || []
    const transaksi = {
        name: getMovie.name,
        ...getData,
        method: getMethod
    }
    history.push(transaksi)

    window.localStorage.setItem("history", JSON.stringify(history))
})