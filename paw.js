const express = require('express');
const app = express();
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

const hostrouter = require('./routes/hostrouter');
app.use(express.json());
const path = require('path');
const authRouter = require('./routes/authRouter');
app.use(express.static(path.join(__dirname,'public')));
app.use(express.urlencoded({extended:true}));
app.use('/api/pawgo',hostrouter);
app.use(authRouter);
app.get("/guest", (req, res) => {

    // Remove previous login session
    req.session.user = null;
    res.render("dashboard", {
        user: null,
        pets: []
    });

});

app.use((req, res, next) => {
    res.status(404).sendFile(path.join(__dirname, 'public', 'pawlogin.html'));
});
const port=process.env.PORT;

mongoose.connect(process.env.DB_URL).then(()=>{
    app.listen(port,()=>{
        console.log(`server on http://localhost:${port}`);
    });
}).catch((err)=>{
 console.log(err);
});

