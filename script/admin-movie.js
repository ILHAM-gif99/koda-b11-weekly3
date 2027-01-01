const tbody = document.querySelector("tbody")

async function movie() {
    try {
        const fet = await fetch("https://raw.githubusercontent.com/ILHAM-gif99/koda-b11-weekly3/refs/heads/main/data/data.json?v=2")
        const respon = await fet.json()
        const data = respon.movies

        const url = new URL(window.location.href);
        const page = Number(url.searchParams.get("page")) || 1;
        const limit = 10;
        const offset = (page - 1) * limit;
        const end = offset + limit;
        const pathPoster = "https://image.tmdb.org/t/p/w780"
        const totalPage = data.length / limit

        const tbody = $("tbody")
        data.slice(offset, end).forEach(mv => {
            const img = pathPoster + mv.poster_path
            const tdImg = $("<td>")
            const divImg = $("<div>").addClass("mv")
            const mvVisible = $("<div>").addClass("visible").append($("<img>").attr("src", "/img/icon-visible.png"), $("<p>").text("Visible"))
            const jdlMovie = $("<p>").addClass("jdl-mv").text(mv.title)
            const timeMovie = $("<p>").addClass("time-mv").text(`${mv.age_rating} · ${mv.duration}`)
            const contJudul = $("<div>").addClass("mv-desc").append(jdlMovie, timeMovie, mvVisible)
            divImg.append($("<img>").attr("src", img), contJudul)
            tdImg.append(divImg)

            const tdCategory = $("<td>")
            const divCate = $("<div>").addClass("full-cate")
            const sci = $("<div>").addClass("sci").append($("<img>").attr("src", "/img/icon-genre-sci.png"), $("<p>").text(mv.category))
            divCate.append(sci)
            tdCategory.append(divCate)

            const tdUpcom = $("<td>").append($("<p>").addClass("upcoming").text("1 upcoming"))

            const tdBtn = $("<td>")
            const divBtn = $("<div>").addClass("btn-cta")
            const btnView = $("<button>").addClass("vp").append($("<img>").attr("src", "/img/icon-viewpage.png"), $("<p>").text("View page"))
            const btnEdit = $("<button>").addClass("ed").append($("<img>").attr("src", "/img/icon-edit.png"), $("<p>").text("Edit"))
            const btnHide = $("<button>").addClass("hd").append($("<img>").attr("src", "/img/icon-hide.png"), $("<p>").text("Hide"))
            const btnDelete = $("<button>").addClass("dlt").append($("<img>").attr("src", "/img/icon-delete.png"), $("<p>").text("Delete"))

            tdBtn.append(divBtn.append(btnView, btnEdit, btnHide, btnDelete))


            tbody.append($("<tr>").append(tdImg, tdCategory, tdUpcom, tdBtn))
        });

        const divBtnPage = $("<div>").addClass("btn-bottom")
        for (let i = 1; i <= totalPage; i++) {
            const btnNomor = $("<a>").attr("href", "admin-movies.html?page=" + i).text(i)
            if (i === page) {
                btnNomor.addClass("btn-no-select")
            } else {
                btnNomor.addClass("btn-no")
            }
            divBtnPage.append(btnNomor)
        }
        $("#card_table").append(divBtnPage)
    } catch (error) {
        console.log(error)
    }

}
movie()