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
    })
})

