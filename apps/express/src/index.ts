import {prisma} from "@repo/db"
import express from "express"
const app=express();

app.get("/",async(req,res)=>{
    const users = await prisma.user.findMany();
  res.json(users);
})
app.listen(8080)