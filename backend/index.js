const express = require('express')
const mongoose = require ('mongoose')
const cors = require('cors') 
const dotenv = require ('dotenv')
const SpeechDataModel = require ('./models/Data')

dotenv.config();

const app = express()
app.use(express.json())
app.use(cors())

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URL)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

const port = process.env.PORT
app.listen(port, () => {
    console.log(`✅ Server Started`)
})

//For SignUp
app.post('/signup', (req, res) =>{
    SpeechDataModel.create(req.body)
    .then((userData) => res.json(userData))
    .catch((err) => res.json(err))
})

//For LogIn
app.post('/login', (req, res) =>{
    const {email, password} = req.body
    SpeechDataModel.findOne({email: email})
    .then(user =>{
        if(user){
            if(user.password === password){
                res.json("success")
            }else{
                res.json("password Incorrect")
            }
        } else{
            res.json("please Sign Up First")
        }
    })
    .catch((err) => res.json(err))
})
