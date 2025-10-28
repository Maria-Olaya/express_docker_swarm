const express = require('express')
const os = require('os')           
const { quotes, getRandomQuote } = require('./quotes')

function createApp () {
  const app = express()

  app.use(express.json())

  app.get('/', (req, res) => {
    res.json({
      status: 'ok',
      message: 'Welcome to the Random Quotes API',
      endpoints: {
        random: '/quotes/random',
        all: '/quotes',
        byId: '/quotes/:id'
      }
    })
  })

  app.get('/quotes', (req, res) => {
    res.json({
      count: quotes.length,
      data: quotes
    })
  })

  /*app.get('/quotes/random', (req, res) => {
    // Replica única por contenedor
    const replicaName = process.env.REPLICA_NAME || `${os.hostname()}-${process.pid}`

    res.json({
        replica: replicaName, // Ahora será distinto por cada contenedor
        quote: getRandomQuote()
    })
  })*/

  app.get('/quotes/random', (req, res) => {
      const replicaName = process.env.REPLICA_NAME || `${os.hostname()}-${process.pid}`
      const quote = getRandomQuote()

      res.json({
          server: replicaName,  // id del contenedor o servidor
          id: quote.id,
          text: quote.text,
          author: quote.author
      })
  })



  app.get('/quotes/:id', (req, res) => {
    const id = Number(req.params.id)
    const quote = quotes.find(entry => entry.id === id)

    if (!quote) {
      return res.status(404).json({
        error: `Quote with id ${id} not found`
      })
    }

    return res.json(quote)
  })

  return app
}

module.exports = { createApp }
