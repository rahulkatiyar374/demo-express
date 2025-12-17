
const express = require('express')

const app = express();
const port = 3000;

app.get('/api/', (req, res) => {
  res.send('Hello World!')
}
);
app.get('/api/test', (req,res)=>{
    res.status(200).json({
        message:"Success",
        Data:"Hello !! your App started"
    })
})
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});