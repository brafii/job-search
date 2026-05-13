let gettitle = document.getElementById('title')
let getlocation = document.getElementById('location')
let getsalary = document.getElementById('salary')
let getjob = document.getElementById('job')
let getdescription = document.getElementById('description')
let responseContainer = document.getElementById('response')

// let getTileResp = document.getElementById('title-resp')
// let locresp = document.getElementById('loc-resp')
// let salaryresp = document.getElementById('salary-resp')
// let jobresp = document.getElementById('job-resp')
// let descresp = document.getElementById('desc-resp')


function search(){

    let fetchTitle = gettitle.value
    let fetchlocation = getlocation.value
    let fetchsalary = salary.value
    let fetchjob = job.value
    let fetchdescription = description.value
    
    let card = document.createElement('div')

    card.className = "search-response mb-5 border p-8 border-gray-300 rounded-sm shadow-sm"

    card.innerHTML = `
    
    <h1 id="title-resp" class="text-3xl font-bold mb-2">${fetchTitle}</h1>

    <div class="job-desc flex gap-5 mb-2">
        <p id="loc-resp">${fetchlocation}</p>
        <p id="salary-resp">${fetchsalary}</p>
        <p id="job-resp">${fetchjob}</p>
    </div>
        <p id="desc-resp">${fetchdescription}</p>
    `
    responseContainer.appendChild(card)

    gettitle.value = ""
    getlocation.value = ""
    getsalary.value = ""
    getjob.value = ""
    getdescription.value = ""

}