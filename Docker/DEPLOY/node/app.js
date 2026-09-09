import express from 'express'
import { connectMongo} from './db/conn.js'
const app=express()

app.use(express())


try {
    await connectMongo()
} catch (error) {
    console.log(error.message)
}



app.get('/obj' , (req,res)=>{

    res.json({
        name:'jugal sharma',
        roll:69,
        school:'kv',
        main:'karan',
        jugal:'45555',
        iam:'jugal',
        karan:'i am your borther',
        45:'jugalshjsy',
        100:'jugal'
    })
})

app.listen(3000 , ()=>{

    console.log(3000)
})


