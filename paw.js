const express = require('express');
const app = express();
const path = require('path');
app.use(
    "/uploads",
    express.static("uploads")
);

app.set('view engine','ejs');
app.set('views','views');
require('dotenv').config();
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const store = MongoStore.create({
    mongoUrl: process.env.DB_URL,
    collectionName: 'sessions'
});
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized : false,
    store: store,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24
    }
}));

const Pet = require('./model/pet');
const hostrouter = require('./routes/hostrouter');
const userRouter = require('./routes/userRouter');
app.use(express.json());
const authRouter = require('./routes/authRouter');
const storeRouter = require('./routes/storeRouter');
app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));
app.use('/api/pawgo',hostrouter);
app.use(authRouter);
app.use(userRouter);
app.use(storeRouter);

app.get("/guest", (req, res) => {

    delete req.session.user;

    res.render("dashboard", {
        user: null,
        pets: []
    });

});
app.get('/', async (req, res) => {
     if (!req.session.user) {
            return res.render('dashboard', {
                user: null,
                pets: []
            });
        }
    

   
    try {

        const pets = await Pet.find({
            owner: req.session.user.id
        });

        res.render('dashboard', {
            user: req.session.user,
            pets
        });

    } catch (err) {

        console.log(err);

        res.status(500).send(
            "Error loading dashboard"
        );
    }
});

app.get('/dashboard', async (req, res) => {
     if (!req.session.user) {
            return res.render('dashboard', {
                user: null,
                pets: []
            });
        }

   
    try {

        const pets = await Pet.find({
            owner: req.session.user.id
        });

        res.render('dashboard', {
            user: req.session.user,
            pets
        });

    } catch (err) {

        console.log(err);

        res.status(500).send(
            "Error loading dashboard"
        );
    }
});

const port=process.env.PORT;

mongoose.connect(process.env.DB_URL).then(()=>{
    app.listen(port,()=>{
        console.log(`server on http://localhost:${port}`);
    });
}).catch((err)=>{
 console.log(err);
});

