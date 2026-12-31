function movie() {
    const jadwal = JSON.parse(window.localStorage.getItem("schedule")) || []
    const url = new URL(window.location.href);
    const page = Number(url.searchParams.get("page")) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;
    const end = offset + limit;
    const pathPoster = "https://image.tmdb.org/t/p/w780"


    const tbody = $("tbody")
    jadwal.slice(offset, end).forEach(mv => {
        const img = pathPoster + mv.img
        const tdImg = $("<td>")
        const divImg = $("<div>").addClass("mv")
        const contJudul = $("<div>").addClass("mv-desc").append($("<p>").addClass("jdl-mv").text(mv.title), $("<p>").addClass("time-mv").text("Studio 1 - Popcorn Hall · 2h 12m"))
        divImg.append($("<img>").attr("src", img).addClass("img-mv"), contJudul)
        tdImg.append(divImg)

        const formatDate = new Date(mv.date)
        const options = {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
        };
        const tdTime = $("<td>").append($("<div>"))
        const time = $("<p>").addClass("time").text("Today · " + mv.time)
        const date = $("<p>").addClass("date").text(formatDate.toLocaleDateString("en-GB", options) + " · Rp " + mv.price)
        tdTime.append(time, date)

        const tdOccu = $("<td>")
        const divOccu = $("<div>").addClass("occu")
        const barOcuu = $("<div>").addClass("bar-occu").append($("<img>").attr("src", "/img/bar-occu.png"), $("<p>").text("0/96"))

        tdOccu.append(divOccu.append(barOcuu, $("<p>").text("96 seats left")))

        const tdBtn = $("<td>")
        const divBtn = $("<div>").addClass("btn-scd")
        const btnEdit = $("<button>").addClass("edit").attr("data-id", mv.id).append($("<img>").attr("src", "/img/icon-edit.png"), $("<p>").text("Edit"))
        const btnDlt = $("<button>").addClass("delete").attr("data-id", mv.id).append($("<img>").attr("src", "/img/icon-delete.png"), $("<p>").text("Delete"))
        tdBtn.append(divBtn.append(btnEdit, btnDlt))


        tbody.append($("<tr>").append(tdImg, tdTime, tdOccu, tdBtn))
    });
}

async function addSchedule() {
    try {
        const body = $("body")
        const resMov = await fetch("https://api.themoviedb.org/3/movie/now_playing?api_key=e40b9894e6ea720ef8fb2588273efd18&region=ID")
        const res = await resMov.json()
        const movie = res.results
        $("#add_schedule").on("click", function () {

            // Menampilkan Card add schedule
            const cardOverlay = $("<div>").addClass("overlay")
            const cardEdit = $("<div>").addClass("card-edit")

            const cardTop = $("<div>").addClass("card-top")
            const jdlCardTop = $("<div>").append($("<img>").attr("src", "/img/icon-date-black.png"), $("<p>").text("Add showtime"))
            const btnClose = $("<button>").attr("id", "close").attr("type", "button").append($("<img>").attr("src", "/img/icon-close.png"))
            cardTop.append(jdlCardTop, btnClose)



            const cardMid = $("<div>").addClass("card-mid")
            const form = $("<form>")
            const contMid = $("<div>").addClass("container-mid")
            const cardForm = $("<div>").addClass("card-form")

            const inputTitle = $("<div>").addClass("form-input")
            const labelTitle = $("<label>").attr("for", "title").text("Movie")
            const selectTitle = $("<select>").attr("id", "title").attr("name", "title")
            movie.forEach((mv) => {
                const optTitle = $("<option>").text(mv.title).attr("value", mv.id)
                selectTitle.append(optTitle)
            })
            inputTitle.append(labelTitle, selectTitle)

            const inputStudio = $("<div>").addClass("form-input")
            const labelStudio = $("<label>").attr("for", "studio").text("Studio")
            const selectStudio = $("<select>").attr("id", "studio").attr("name", "studio")
            selectStudio.append($("<option>").attr("value", "studio-1").text("Studio 1 - Popcorn Hall (8×12)"))
            inputStudio.append(labelStudio, selectStudio)

            const formDate = $("<div>").addClass("form-input")
            const labelDate = $("<label>").attr("for", "date").text("Date")
            const inputDate = $("<input>").attr("id", "date").attr("name", "date").attr("type", "date")
            formDate.append(labelDate, inputDate)

            const formTime = $("<div>").addClass("form-input")
            const labelTime = $("<label>").attr("for", "time").text("Time")
            const inputTime = $("<input>").attr("id", "time").attr("name", "time").attr("type", "time")
            formTime.append(labelTime, inputTime)

            const formPrice = $("<div>").addClass("form-input")
            const labelPrice = $("<label>").attr("for", "price").text("Ticket price (Rp)")
            const inputPrice = $("<input>").attr("id", "price").attr("name", "price").attr("type", "number")
            formPrice.append(labelPrice, inputPrice)


            cardForm.append(inputTitle, inputStudio, formDate, formTime, formPrice)
            contMid.append(cardForm, $("<p>").addClass("attention").text("A showtime blocks its studio for the movie’s full duration. Slots may run back-to-back, but they may not overlap."))

            const button = $("<div>").addClass("btn-showtime")
            const btnCancel = $("<button>").addClass("cancel").attr("type", "button").append($("<p>").text("Cancel"))
            const btnAdd = $("<button>").addClass("add").attr("type", "submit").attr("id", "add").append($("<img>").attr("src", "/img/icon-save.png"), $("<p>").text("Add showtime"))
            button.append(btnCancel, btnAdd)

            form.append(contMid, button)
            cardMid.append(form)
            cardEdit.append(cardTop, cardMid)
            cardOverlay.append(cardEdit)
            body.prepend(cardOverlay)

            // Close card add
            btnClose.on("click", function () {
                cardOverlay.remove()
            })

            btnCancel.on("click", function () {
                cardOverlay.remove()
            })


            form.on("submit", function () {

                const mv = movie.find(m => m.id === Number(selectTitle.val()))
                let schedule = JSON.parse(window.localStorage.getItem("schedule")) || []
                const jadwal = {
                    id: Date.now(),
                    title: mv.title,
                    img: mv.poster_path,
                    studio: selectStudio.val(),
                    price: Number(inputPrice.val()),
                    date: inputDate.val(),
                    time: inputTime.val()
                }
                schedule.push(jadwal)
                window.localStorage.setItem("schedule", JSON.stringify(schedule))

                window.alert("schedule successfully added")
            })
        })
    } catch (error) {
        console.log(error)
    }
}

function deleteSchedule() {
    const body = $("body")
    $("tbody").on("click", (".delete"), function () {
        const jadwal = JSON.parse(window.localStorage.getItem("schedule")) || []
        const id = Number($(this).attr("data-id"))
        const hapus = jadwal.findIndex((hps) => hps.id === id)
        const item = jadwal[hapus]
        const cardMid = $("<div>").addClass("card-mid")
        const baris = $(this).closest("tr")

        const cardOverlay = $("<div>").addClass("overlay")
        const cardEdit = $("<div>").addClass("card-edit")

        const cardTop = $("<div>").addClass("card-top")
        const jdlCardTop = $("<div>").append($("<img>").attr("src", "/img/icon-date-black.png"), $("<p>").text("Add showtime"))
        const btnClose = $("<button>").attr("id", "close").attr("type", "button").append($("<img>").attr("src", "/img/icon-close.png"))
        cardTop.append(jdlCardTop, btnClose)

        const formatDate = new Date(item.date)
        const options = {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
        };

        cardMid.append($("<p>").addClass("warning").text(`Delete ${item.title} at ${item.time} on ${formatDate.toLocaleDateString("en-GB", options)} (${item.studio}) ? This cannot be undone. Past cancelled bookings keep their ticket history.`))

        const button = $("<div>").addClass("btn-showtime")
        const btnCancel = $("<button>").addClass("cancel").attr("type", "button").append($("<p>").text("Cancel"))
        const btnDelete = $("<button>").addClass("add").attr("type", "button").attr("id", "delete").append($("<img>").attr("src", "/img/icon-save.png"), $("<p>").text("Delete showtime"))
        button.append(btnCancel, btnDelete)

        btnDelete.on("click", function () {
            jadwal.splice(hapus, 1)
            window.localStorage.setItem("schedule", JSON.stringify(jadwal))
            baris.remove()
            window.alert("schedule successfully deleted")
            cardOverlay.remove()
        })

        btnCancel.on("click", function () {
            cardOverlay.remove()
        })

        btnClose.on("click", function () {
            cardOverlay.remove()
        })

        cardEdit.append(cardTop, cardMid, button)
        cardOverlay.append(cardEdit)
        body.prepend(cardOverlay)
    })
}
deleteSchedule()
addSchedule()
movie()