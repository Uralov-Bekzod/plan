console.log("web server-localhost");
const path = require('path');
const express =require('express');
const app = express();

/// mongoDB chaqirish /// 
const db = require("./server").db();

//// kirish ///
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//// views ////
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


//// 4 ////  routing code //
//// 4 //// routing code //
app.get("/create-item", (req, res) => {
    console.log(req.body);
    const new_plan = req.body.plan;
    db.collection("plans").insertOne({ plan: new_plan }, (err, data) => {
        if (err) {
            console.log(err);
            res.status(500).send("Xatolik yuz berdi");
        } else {
            console.log("Ma'lumot saqlandi:", data);
            res.status(200).send("Yaratildi");
        }
    });
});

app.get("/", function (req, res) {
    db.collection("plans")
        .find()
        .toArray((err, data) => {
            if (err) {
                console.log("something went wrong");
                res.status(500).send("Xatolik");
            } else {
                console.log(data);
                res.render("plan", { plans: data }); // plan.ejs yoki plan.hbs fayli bo‘lishi kerak
            }
        });
});

module.exports = app;







