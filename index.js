import express from 'express';  
import bodyParser from 'body-parser';

const app = express();
const PORT = 3000;  

app.use(express.static('public'));

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index.ejs');
});

app.get('/home', (req, res) => {
  res.render('index.ejs');
});

app.get("/create" , (req , res) =>{
    res.render('create.ejs');
});

app.get("/edit/1" , (req , res) =>{
    res.render('edit.ejs');
});



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});