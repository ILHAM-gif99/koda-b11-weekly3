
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

function seatOrd() {
    noSeat.forEach((seat) => {
        seat.addEventListener("click", () => {
            const selectedSeat = seat.getAttributeNode("id").value
            if (jmlSeat.includes(selectedSeat)) {
                seat.setAttribute("class", "no")
                const index = jmlSeat.indexOf(selectedSeat)
                if (index !== -1) {
                    jmlSeat.splice(index, 1);
                }
            } else {
                seat.setAttribute("class", "selected")
                jmlSeat.push(selectedSeat)
            }
        })
    })
}
seatOrd()