const express = require('express')
const expressLayouts = require('express-ejs-layouts')
const app = express()
const port = 3000
const chalk = require('chalk')
const { loadContact,findContact,addContac,cekDuplikat,deleteConatc } = require('./utils/contacts')
const { body, validationResult,check } = require('express-validator')
const flash = require('connect-flash')
const cookieParser = require('cookie-parser')
const session = require('express-session')


//gunakan Ejs
app.set('view engine', 'ejs')

//third party midlewere
app.use(expressLayouts)

//todo built-in middlewear
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))

app.use(cookieParser('secret'))
app.use(
    session({
        cookie: { maxAge: 600 },
        secret: 'secret',
        resave: true,
        saveUninitialized: true,
    })
)

app.use(flash())

app.get('/', (req , res) => {
    res.render('index', {
        layout : 'layouts/main-layouts',
        title : 'halaman index'
    })
})

app.get('/home', (req , res) => {
    res.render('home' , {
        layout: 'layouts/main-layouts',
        title : 'halaman home'
    })
})

app.get('/kontak', (req , res) => {
    const contacts = loadContact()
    res.render('kontak', {
        layout: 'layouts/main-layouts',
        title : 'halaman kontak', 
        contacts,
        msg: req.flash('msg')
        })
})

// halaman form
app.get('/kontak/add', (req,res) => {
    res.render('add', {
        layout: 'layouts/main-layouts',
        title : 'halama add'
    })
})

//proses data kontak 
app.post('/kontak', [
    body('nama').custom((value) => {
        const duplicate = cekDuplikat(value)
        if(duplicate) {
            throw new Error('name has been used before')
        }
        return true
    }) ,
    check('email', 'email is not valid').isEmail(), 
    check('notelp', 'incorec number phone').isMobilePhone('id-ID')],
    (req,res) => {
    const errors = validationResult(req)

    if(!errors.isEmpty()) {
        // return res.status(400).json({ errors: errors.array()})
        res.render('add' , {
        layout: 'layouts/main-layouts',
        title : 'halaman add', 
            errors : errors.array()            
        })
    }else{
    const data = req.body
    //kirim flash message
    req.flash('msg', 'data has been update ✅')
    addContac(data)
    res.redirect('/kontak')
    }
})

app.get('/kontak/edit/:nama', (req,res)=>{
    const contac = findContact(req.params.nama)
    res.render('edit', {
        title: 'form edit',
        layout: 'layouts/main-layouts',
        contac
    })
})

app.get('/kontak/delete/:nama', (req,res) => {
    const contact = findContact(req.params.nama)
    if(!contact) {
        res.status(404)
        res.send('<center><h1>404 Not Found</h1></center>')
    }else{
        deleteConatc(req.params.nama)
            req.flash('msg', 'data has been delete ✅')
    res.redirect('/kontak')
    }
})

app.get('/kontak/:nama', (req , res) => {
    const contact = findContact(req.params.nama)

    res.render('detail', {
        layout: 'layouts/main-layouts',
        title : 'halaman detail', 
        contact
        })
})

app.use((req , res)=>{
    res.status(404)
    res.send('<center><h1>404 Not Found</h1></center>')
})

app.listen(port , () => {
    console.log(`app listening on port ${chalk.bgGreenBright.bold(port)}`)
})