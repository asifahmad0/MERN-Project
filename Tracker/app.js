const express = require('express')
const app = express()
const http = require('http')
const path = require('path')
const soketio = require('socket.io')


const server = http.createServer(app)
const io = soketio(server)

app.set('view engine', "ejs");
app.use(express.static(path.join(__dirname, "public")))

io.on("connection", function(socket){
    socket.on('send-location', function(data){
        io.emit('recieved-location', {id: socket.id, ...data });
    })
    socket.on('disconnect', ()=>{
        io.emit('user-disconnect', socket.id);
     })
     console.log('Connected')
})

app.get('/',(req, res)=>{
    res.render("index")
})



server.listen(8000)