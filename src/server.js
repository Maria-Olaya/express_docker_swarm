// server.js
const { createApp } = require('./app')

const PORT = Number(process.env.PORT) || 3000
const SERVER_ID = process.env.SERVER_ID || Math.floor(Math.random() * 1000) // default random

const app = createApp(SERVER_ID)

app.listen(PORT, () => {
    console.log(`Servicio Random Quotes [server:${SERVER_ID}] escuchando en el puerto ${PORT}`)
})
