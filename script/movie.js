async function movieAll() {
    try {
        const resMov = await fetch("https://api.themoviedb.org/3/movie/now_playing?api_key=e40b9894e6ea720ef8fb2588273efd18&region=ID")
        const resGenre = await fetch("https://api.themoviedb.org/3/genre/movie/list?api_key=e40b9894e6ea720ef8fb2588273efd18&region=ID")
        const res = await resMov.json()
        const resGen = await resGenre.json()
        const movie = res.results
        const genres = resGen.genres


        const url = new URL(window.location.href);
        const page = Number(url.searchParams.get("page")) || 1;
        const limit = 6;
        const offset = (page - 1) * limit;
        const end = offset + limit;
        const movieAll = document.getElementById("movie_all")
        const pathPoster = "https://image.tmdb.org/t/p/w780"

        const btnPage = document.getElementById("btn_page")
        const btnPageNo = btnPage.querySelectorAll("a")

        btnPageNo.forEach((btn) => {
            if (btn.textContent.trim() == page) {
                btn.setAttribute("class", "btn-page-select")
            } else {
                btn.setAttribute("class", "btn-page-no")
            }
        })

        movie.slice(offset, end).forEach(mv => {
            const movieCard = document.createElement("div")
            movieCard.setAttribute("class", "movie-card-sect3")
            movieAll.prepend(movieCard)

            const gambar = document.createElement("div")
            gambar.setAttribute("class", "gambar1")

            const codeFilm = document.createElement("div")
            codeFilm.setAttribute("class", "code-film1")
            const isiCodeFilm = document.createElement("p")
            isiCodeFilm.textContent = "PG-13"
            codeFilm.append(isiCodeFilm)

            const codeDate = document.createElement("div")
            codeDate.setAttribute("class", "code-date")
            const iconCodeDate = document.createElement("img")
            iconCodeDate.src = "/img/icon-time.png"
            iconCodeDate.alt = "icon"
            const isiCodeDate = document.createElement("p")
            isiCodeDate.textContent = mv.release_date
            codeDate.append(iconCodeDate, isiCodeDate)

            const imgMovie = document.createElement("img")
            imgMovie.src = pathPoster + mv.poster_path

            gambar.append(codeFilm, codeDate, imgMovie)

            const cardBottom = document.createElement("div")
            cardBottom.setAttribute("class", "card-sect3")

            const category = document.createElement("div")
            category.className = "category"

            const id = mv.genre_ids
            id.forEach((genre) => {
                const cate = document.createElement("div")
                cate.className = "genre1"
                const genreFull = document.createElement("p")
                const cari = genres.find((el) => el.id == genre)
                genreFull.textContent = cari.name
                cate.append(genreFull)
                category.append(cate)
            })


            const namaMovie = document.createElement("p")
            namaMovie.setAttribute("class", "jdl-card-2")
            namaMovie.textContent = mv.title

            const time = document.createElement("div")
            time.setAttribute("class", "time1")
            const iconTime = document.createElement("img")
            const textTime = document.createElement("p")
            iconTime.src = "/img/icon-time1.png"
            textTime.textContent = "2h 30m"
            time.append(iconTime, textTime)

            const descript = document.createElement("p")
            descript.setAttribute("class", "desc-card-3")
            descript.textContent = mv.overview

            const cardBtn = document.createElement("div")
            cardBtn.className = "btn-sect3"

            const price = document.createElement("div")
            price.className = "desc-price"
            const from = document.createElement("p")
            const total = document.createElement("p")
            from.className = "from"
            from.textContent = "FROM"
            total.className = "price"
            total.textContent = "Rp 50.000"
            price.append(from, total)

            const btnTicket = document.createElement("a")
            btnTicket.className = "btn-tick"
            btnTicket.href = "seat.html"

            btnTicket.addEventListener("click", () => {
                const movie = {
                    name: mv.title,
                    img: imgMovie.src
                }
                window.localStorage.setItem("movie", JSON.stringify(movie))
            })


            const descBtn = document.createElement("p")
            descBtn.textContent = "Get tickets"
            const iconBtn = document.createElement("img")
            iconBtn.src = "/img/icon-next.png"
            iconBtn.alt = "next"

            btnTicket.append(descBtn, iconBtn)


            cardBtn.append(price, btnTicket)
            cardBottom.append(category, namaMovie, time, descript, cardBtn)

            movieCard.append(gambar, cardBottom)
        });
    }

    catch (error) {

        console.error(error)
    }
}

movieAll()