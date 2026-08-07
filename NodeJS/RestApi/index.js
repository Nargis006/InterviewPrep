const express = require('express');
const mongoose = require('mongoose');

// Steps to connect mongoose
// 1. Define the schema
// 2. Create model for that Schema
// 3. Connect to mongoose DB
// 4. DO CURD using that Model

mongoose.connect('mongodb://127.0.0.1:27017/MaviaApp')
    .then(() => console.log('Mongodb connected'))
    .catch((error) => console.log('issue in connecting db', error))

const schema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String
    },
    gender: {
        type: String
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
},
    { timestamps: true });

const User = mongoose.model('user', schema);

const app = express();
const PORT = 8000;
app.use(express.urlencoded({ extended: true }));

app.get('/api/users', async (req, res) => {
    const allDbUsers = await User.find({})
    res.status(200).json(allDbUsers)
});

app.post('/api/user', async (req, res) => {
    const body = req.body;
    if (!body
        || !body.first_name
        || !body.last_name
        || !body.gender
        || !body.email
    ) {
        res.status(400).json({ msg: "Please fill the required details." })
    }

    const result = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        gender: body.gender,
        email: body.email,
    })

    res.status(201).json({ msg: ' Success' })

});

app.route('/api/users/:id')
.get(async(req, res) => {
    user = await User.findById(req.params.id);
    res.status(200).json(user);
})
.patch(async(req, res) => {
    user = await User.findByIdAndUpdate(req.params.id, {lastName: Sajid});
})
.delete(async(req, res) => {
    user = await User.findByIdAndDelete(req.params.id);
})

app.listen(PORT, (error, result) => {
    if (error) {
        console.log('Issue connecting the port');
    }
    console.log(`Connected and listing from port ${PORT}`);
})