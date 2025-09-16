const express=require('express')
const app=express()
userRoutes=require('./routes/userRoutes')
require('./db')
const PORT=3000

app.use(express.json());
app.use('/api', userRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
