import express from 'express'
import fs from 'fs';

const app = express()

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  fs.readdir(`./files`,function(err,files){
      res.render('index', { files:files});
  })
})

app.get('/files/:filename', (req, res) => {
  fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,filedata){
    res.render('show',{filename : req.params.filename,filedata:filedata})
  })
})

app.post('/create', (req, res) => {
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details,function(err){
        res.redirect("/")
    });
})

app.get('/edit/:filename', (req, res) => {
  res.render('edit', {filename: req.params.filename});
})

app.post('/edit', (req, res) => {
  const oldPath = `./files/${req.body.previous}`;
  const newPath = `./files/${req.body.new}.txt`; 

  fs.rename(oldPath, newPath, function(err) {
    if (err) {
      console.error(err);
      return res.send("Error renaming file");
    }
    res.redirect('/');
  });
});


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})