const mongoose = require ('mongoose')

const SpeechDataSchema  = new mongoose.Schema({
    name: String,
    email: String,
    password: String
})

const SpeechDataModel = mongoose.model("userData", SpeechDataSchema)
module.exports = SpeechDataModel