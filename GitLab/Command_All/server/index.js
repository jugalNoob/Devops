

import express from 'express'

const app=express()

const port=9000;
app.get('/home' , (req,res)=>{

  let obj={name:'jugal sharma' , roll:45}
  res.send(obj)
})

app.listen(port , ()=>{
  console.log(port)
})