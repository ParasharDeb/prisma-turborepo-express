import express from "express"
const app=express();
app.use(express.json())
app.get("/",async(req,res)=>{
    const { prisma } = await import("@repo/db");
    const users = await prisma.user.findMany();
    res.json(users);
})
app.listen(process.env.PORT ? Number(process.env.PORT) : 8082)