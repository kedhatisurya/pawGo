const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
    petName: {
        type: String,
        required: true,
        trim: true
    },

    breed: {
        type: String,
        required: true,
        trim: true
    },

    age: {
        type: Number,
        required: true,
        min: 0
    },

    weight: {
        type: Number,
        required: true,
        min: 0
    },

    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female"]
    },

    vaccinationStatus: {
        type: String,
        required: true,
        enum: ["Vaccinated", "Not Vaccinated"]
    },

    petType: {
        type: String,
        required: true,
        enum: ["Dog", "Cat", "Bird", "Other"]
    },

    petPhoto: {
        type: String,
        default: ""
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // your user model name
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Pet", petSchema);