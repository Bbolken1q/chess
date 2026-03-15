import { Game } from 'js-chess-engine'
import { Server } from 'socket.io'

const game = new Game()
const io = new Server(3000, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
})

const fields = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

// from and to should be objects with x and y properties, where x is the column (0-7) and y is the row (0-7) 
const move = (from, to) => {

    let fromString = fields[from.x] + (from.y + 1)
    let toString = fields[to.x] + (to.y + 1)

    console.log(fromString, toString)

    try {
        game.move(fromString, toString)
    }
    catch (e) {
        console.log(e)
    }
}

move({x: 3, y: 1}, {x: 3, y: 3})
// move('e2', 'e4')

console.log(game.exportJson())

io.on('connection', (socket) => {
    console.log('A user connected');
  
    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('A user disconnected');
    });
  });