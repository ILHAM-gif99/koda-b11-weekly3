const ticket = JSON.parse(window.localStorage.getItem("history"))
const containerCard = $("#cont_card")
const hargaTicket = ticket.reduce((sum, t) =>
    sum + t.finalTotal, 0
)

$("#info_ticket").text(ticket.length + " bookings · " + ticket.length + " confirmed · 0 cancelled · Rp " + hargaTicket + " spent")

// Menampilkan daftar ticket
ticket.forEach((tick) => {
    const ticketCard = $("<div>").addClass("ticket-card")

    const cardTop = $("<div>").addClass("card-top")
    const icon = $("<div>").addClass("status").append($("<img>").attr("src", "/img/icon-confirmed.png"), $("<p>").text("Confirmed"))

    cardTop.append($("<p>").text("CP-DNKMN9"), icon)

    const cardBot = $("<div>").addClass("card-bott")
    const descTick = $("<div>").addClass("desc-tick")

    const dateTick = $("<div>").addClass("info-ticket-card").append($("<img>").attr("src", "/img/icon-date-black.png"), $("<p>").text("Tue, 22 Dec 2026 · 12:30"))
    const room = $("<div>").addClass("info-ticket-card").append($("<img>").attr("src", "/img/icon-studio.png"), $("<p>").text("Studio 2 - Velvet Room"))
    const promo = $("<div>").addClass("info-ticket-card").append($("<img>").attr("src", "/img/icon-studio.png"), $("<p>").text("Promo " + tick.namaDisc + " · saved Rp " + tick.discon))
    descTick.append(dateTick, room, promo)

    const contSeat = $("<div>").addClass("seat")
    const seat = tick.seat
    seat.forEach((s) => {
        contSeat.append($("<p>").addClass("no-seat").text(s))
    })

    const total = $("<div>").addClass("total")
    const final = $("<div>").addClass("final").append($("<p>").addClass("paid").text("TOTAL PAID"), $("<p>").addClass("total-all").text("Rp " + tick.finalTotal))
    const btn = $("<div>").addClass("btn-tick")
    const btnVt = $("<button>").addClass("btn-vt").append($("<img>").attr("src", "/img/icon-view-tick.png"), $("<p>").text("View Ticket"))
    const btnCancel = $("<button>").addClass("btn-cancel").append($("<img>").attr("src", "/img/icon-cancel.png"), $("<p>").text("Cancel"))

    btn.append(btnVt, btnCancel)

    total.append(final, btn)
    cardBot.append($("<p>").text(tick.name), descTick, contSeat, total)


    ticketCard.append(cardTop, cardBot)
    containerCard.append(ticketCard)
})