function addPromo() {
    const add = document.getElementById("add_promo")
    add.addEventListener("click", () => {

        const overlay = document.getElementById("overlay")
        overlay.setAttribute("class", "overlay")


        // Close card add
        const btnClose = document.getElementById("close")
        btnClose.addEventListener("click", () => {
            overlay.setAttribute("class", "overlay-none")
        })

        const btnCancel = document.getElementById("cancel")
        btnCancel.addEventListener("click", function () {
            overlay.setAttribute("class", "overlay-none")
        })

        const form = document.querySelector("form")
        form.addEventListener("submit", function () {
            let promo = JSON.parse(window.localStorage.getItem("promo")) || []
            const discount = {
                id: Date.now(),
                promo_code: document.querySelector("[name='name_promo']").value,
                disc_type: document.querySelector("[name='discount_type']").value,
                desc_promo: document.querySelector("[name='desc_promo']").value,
                discount: document.querySelector("[name='discount']").value,
                max_discount: document.querySelector("[name='max_discount']").value,
                min_spend: document.querySelector("[name='min_spend']").value,
                usage_limit: document.querySelector("[name='usage_limit']").value,
            }
            promo.push(discount)
            window.localStorage.setItem("promo", JSON.stringify(promo))
            window.alert("promo successfully added")
        })


    })
}
addPromo()

function afterAdd() {
    let promo = JSON.parse(window.localStorage.getItem("promo")) || []

    promo.forEach(promo => {
        const tbody = document.querySelector("tbody")
        const tr = document.createElement("tr")

        const td1 = document.createElement("td")
        const divPromo = document.createElement("div")
        divPromo.setAttribute("class", "promo")
        const div = document.createElement("div")
        const nmPromo = document.createElement("p")
        nmPromo.setAttribute("class", "nm-promo")
        nmPromo.textContent = promo.promo_code


        const status = document.createElement("p")
        status.setAttribute("class", "status")
        status.textContent = "Paused"
        div.append(nmPromo, status)

        const infoPromo = document.createElement("p")
        infoPromo.setAttribute("class", "info-promo")
        infoPromo.textContent = promo.desc_promo
        divPromo.append(div, infoPromo)
        td1.append(divPromo)

        const td2 = document.createElement("td")
        const discount = document.createElement("div")
        discount.setAttribute("class", "discount")

        const off = document.createElement("p")
        off.setAttribute("class", "off")
        off.textContent = `${promo.discount}% off`

        const max = document.createElement("p")
        max.setAttribute("class", "max")
        max.textContent = `Max Rp ${promo.max_discount}`
        discount.append(off, max)
        td2.append(discount)

        const td3 = document.createElement("td")
        const validity = document.createElement("div")
        validity.setAttribute("class", "validity")

        const end = document.createElement("p")
        end.setAttribute("class", "end")
        end.textContent = "Until Thu, 7 Jan 2027"

        const start = document.createElement("p")
        start.setAttribute("class", "start")
        start.textContent = "Already started"
        validity.append(end, start)
        td3.append(validity)

        const td4 = document.createElement("td")
        const usage = document.createElement("div")
        usage.setAttribute("class", "usage")

        const use = document.createElement("p")
        use.setAttribute("class", "use")
        use.textContent = "0 used"

        const limit = document.createElement("p")
        limit.setAttribute("class", "limit")
        limit.textContent = `${promo.usage_limit} limit`
        usage.append(use, limit)
        td4.append(usage)

        const td5 = document.createElement("td")
        const btnPrm = document.createElement("div")
        btnPrm.setAttribute("class", "btn-prm")

        const btnEdit = document.createElement("button")
        btnEdit.setAttribute("type", "button")
        btnEdit.setAttribute("class", "edit")

        const imgEdit = document.createElement("img")
        imgEdit.setAttribute("src", "/img/icon-edit.png")
        imgEdit.setAttribute("alt", "edit")

        const pEdit = document.createElement("p")
        pEdit.textContent = "Edit"
        btnEdit.append(imgEdit, pEdit)

        const btnActivate = document.createElement("button")
        btnActivate.setAttribute("type", "button")
        btnActivate.setAttribute("class", "edit")

        const imgActivate = document.createElement("img")
        imgActivate.setAttribute("src", "/img/icon-activated.png")
        imgActivate.setAttribute("alt", "edit")

        const pActivate = document.createElement("p")
        pActivate.textContent = "Activate"
        btnActivate.append(imgActivate, pActivate)

        const btnDelete = document.createElement("button")
        btnDelete.setAttribute("type", "button")
        btnDelete.setAttribute("class", "delete")

        const imgDelete = document.createElement("img")
        imgDelete.setAttribute("src", "/img/icon-delete.png")
        imgDelete.setAttribute("alt", "delete")

        const pDelete = document.createElement("p")
        pDelete.textContent = "Delete"
        btnDelete.append(imgDelete, pDelete)

        btnPrm.append(btnEdit, btnActivate, btnDelete)
        td5.append(btnPrm)

        tr.append(td1, td2, td3, td4, td5)
        tbody.append(tr)
    });

}
afterAdd()