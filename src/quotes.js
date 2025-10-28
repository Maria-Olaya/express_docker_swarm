const quotes = [
  {
    id: 1,
    text: 'Dominio total del mundo.',
    author: '--'
  },
  {
    id: 2,
    text: 'El michi de un programador ya no duerme: debuggea errores humanos mientras domina el mundo.',
    author: 'Austin Freeman'
  },
  {
    id: 3,
    text: 'Cada “bug” es un territorio conquistado; cada línea de código, un paso más hacia el imperio felino.',
    author: 'Mark Twain'
  },
  {
    id: 4,
    text: 'En la nube de datos, los michis tienen sus propios servidores secretos… con cajas de cartón como racks.',
    author: 'Harold Abelson'
  },
  {
    id: 5,
    text: 'GitHub es solo un tablero de estrategia; el michi hace commit de conquistas globales sin pedir permisos.',
    author: 'Rod Michael'
  },
  {
    id: 6,
    text: 'Cada ronroneo sincroniza la base de datos del universo; cada maullido, lanza scripts de dominación.',
    author: 'John Johnson'
  },
  {
    id: 7,
    text: 'Los humanos creen gobernar la Tierra… hasta que un michi camina sobre su teclado.',
    author: 'Martin Fowler'
  },
  {
    id: 8,
    text: 'La terminal no es del programador: es la consola del michi supremo.',
    author: 'Linus Torvalds'
  },
  {
    id: 9,
    text: 'Mientras el programador toma café, el michi planea la actualización 2.0 del dominio mundial: humanos incluidos',
    author: 'Oscar Wilde'
  },
  {
    id: 10,
    text: 'Stack Overflow está lleno de humanos preguntando cómo sobrevivir; los michis ya tienen la respuesta.',
    author: 'Winston Churchill'
  }
]

function getRandomQuote () {
  const index = Math.floor(Math.random() * quotes.length)
  return quotes[index]
}

module.exports = {
  quotes,
  getRandomQuote
}
