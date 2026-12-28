import mongoos from "mongoose";
import initdata from "./data.js";
import listing from "../models/listing.mjs";

const mongo_url = "mongodb://127.0.0.1:27017/webdatabase";


main()
    .then(()=>{
        console.log("connected to database")
    })
    .catch((err)=>{
        console.log(err)
    })

async function main(){
    await mongoos.connect(mongo_url)
} 


const initDB = async () =>{
    await listing.deleteMany({});
    initdata.data.map((obj)=>({...obj,owner: "6b2f56f5bc9db4de153018cc"}))
    await listing.insertMany(initdata.data);
    console.log("data was intionalize")
}

initDB();