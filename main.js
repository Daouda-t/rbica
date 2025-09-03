let nameinput = document.querySelector('#nameinput')
let numberinput = document.querySelector('#numberinput')

btnShow =document.querySelector('#btnShow')
btnAdd = document.querySelector('#btnAdd')
btnRemove = document.querySelector('#btnRemove')
btnEdit = document.querySelector('#btnEdit')

let check = false

let containerContatcts = document.querySelector('.containerContacts')

let Rubrica = {
    listaContatti: [
        {name: `mario`, number: 1234567890},
        {name: `walter`, number: 234567890},
    ],

    showContacts: function(){
        this.listaContatti.forEach(contatto =>{
             let p = document.createElement('p')
             p.innerHTML = `${contatto.name}: ${contatto.number}`
             containerContatcts.appendChild(p)
        })
},

addcontacts: function(newName, newNumber){
    this.listaContatti.push({name: newName, number: newNumber})
},


removeContacts: function(removeName){
let filtered = this.listaContatti.filter(contatto => contatto.name != removeName)
this.listaContatti = filtered

},

editContacts: function(nome, numero){
    this.listaContatti.forEach(contatto =>{
        if(contatto.name == nome){
            contatto.number = numero
        }
    })
}
}


btnShow.addEventListener('click', ()=>{
    if(check == false){
        Rubrica.showContacts()
        btnShow.innerHTML = `nascondi contatti`
        check = true
    }else{
        check = false
        containerContatcts.innerHTML = ``
        btnShow.innerHTML = `mostra contatti`
    }
})

btnAdd.addEventListener('click', ()=>{
    if(nameinput.value != ``){
        Rubrica.addcontacts(nameinput.value, numberinput.value)
  numberinput.value = ``
  numberinput.value = ``
    }
})

btnRemove.addEventListener('click', ()=>{
    if(nameinput != ``){
        Rubrica.removeContacts(nameinput.value)
        nameinput.value = ``
    }
})

btnEdit.addEventListener('click', ()=>{
    if(nameinput != ``){
        Rubrica.editContacts(nameinput.value, numberinput.value)
        nameinput.value = ``
        numberinput.value = ``
    }
})