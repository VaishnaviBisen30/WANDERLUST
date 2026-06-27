const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose').default; 
//defines a username and password field for us, and also adds some methods to our schema

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
    }
});

// console.log(passportLocalMongoose);
UserSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('User', UserSchema);