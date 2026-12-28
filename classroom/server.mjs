import express from "express";
import users from "./routes/user.mjs"; 
import posts from "./routes/post.mjs";
const app = express();
import session from "express-session";
import flash from "connect-flash"

app.set("view engine","ejs")
app.set("views",path.join(currentDir,"/views"))

const sessionOptions = {secret:"mysuperstring",resave:false,saveUninitialized:true}
   
app.use(session(sessionOptions));
app.use(flash());

app.get ("/register",(req,res)=>{
    let{name = "anonymous"} = req.query
    res.session.name = name;
    req.flash("sucees","user register successful ")
    res.redirect("/hello")
})

app.get("/hello",(req,res)=>{
    res.send(`hello,${req.session.name}`)
})
// app.get("/reqcount",(req,res)=>{
//     if(req.session.count){
//         req.session.count++
//     }else{
//         req.session.count = 1
//     }

//     res.send(`You send a request ${req.session.count} times`)
// })

app.use("/users", users);
app.use("/posts",posts);

app.listen(3000, () => {
    console.log("server is listening on port 3000");
});
