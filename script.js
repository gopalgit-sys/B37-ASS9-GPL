

const nameInput=document.getElementById("name")
const phoneInput=document.getElementById("phone")
const form=document.getElementById("adbtn")
const output=document.getElementById("output-control")

// add api link

const API="https://6890f4f7944bf437b597e0b1.mockapi.io/phonebook"
           
// get a data from api

async function getdata(){
    const response=await fetch(API)
    const data=await response.json()

    output.innerHTML=''
    data.forEach((phonedata)=>{
        const newdata=document.createElement("div")
        newdata.setAttribute("class","row d-flex justify-content-center p-2")
        newdata.innerHTML= `<h5 class="col-4">${phonedata.name}</h5>
                            <h5 class="col-4">${phonedata.phone}</h5>
                            <h5 class="col-2 text-center" style="color:red; cursor:pointer" onclick="del(${phonedata.id})">Delete</h5>`
        output.appendChild(newdata)
    })
}

//   add inputs and stored data

form.addEventListener("submit", async(event)=>{
    event.preventDefault()
    const newcontact={
        name:nameInput.value,
        phone:phoneInput.value,
    }

    await fetch(API, {
        method:'POST',
        headers:{'Content-Type':'Application/JSON'},
        body:JSON.stringify(newcontact)
    })
    nameInput.value=''
    phoneInput.value=''
    getdata()
})

//    delete data

async function del(id){
    await fetch(`${API}/${id}`,{
        method:'DELETE'
    })
    getdata()
}

getdata()



