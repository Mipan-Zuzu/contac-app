const fs = require('fs')
const chalk = require('chalk')
const validator = require('validator')

const dirPath = './data'
if(!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath)
}

const dataPath = './data/contacts.json'
if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, '[]' , 'utf-8')
}

const loadContact = () => {
    const fileBuffer = fs.readFileSync('data/contacts.json', 'utf-8')
    const contacts = JSON.parse(fileBuffer)
    return contacts
}


const findContact = (nama) => {
    const contacts = loadContact() 
    const contact = contacts.find(
        (contact) => contact.nama.toLowerCase() === nama.toLowerCase()
    )
    return contact
}

// menimpa file contac.json dengan data yang baru 
const saveContac = (contacts) => {
    fs.writeFileSync('data/contacts.json', JSON.stringify(contacts))
}

// menambahkan data kontak new 
const addContac = (contac) => {
    const contacts = loadContact()
    contacts.push(contac)
    saveContac(contacts)
}

//cek nama yang dupe
const cekDuplikat = (nama) => {
    const contac = loadContact()
    return contac.find((contac) => contac.nama == nama)
}

//delete contac
const deleteConatc = (nama) => {
    const contacts = loadContact()
    const filterContac = contacts.filter((contact) => contact.nama != nama)
    saveContac(filterContac)
    
}

module.exports = { loadContact,findContact,addContac,cekDuplikat,deleteConatc }
