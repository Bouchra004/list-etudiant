const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

 const studentRoutes = require('./routes/students');


app.use('/students', studentRoutes);
app.get('/test',(req,res)=>{
    res.json({message :'ok'})

})

app.listen(3000, () => {
    console.log('API running on port 3000');
});

module.exports = app;
