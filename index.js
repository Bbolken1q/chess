

const c = document.getElementById("mainGameCanvas");
const ctx = c.getContext("2d");

const w = (c.width = window.innerWidth / 2.5);
const h = (c.height = w);

var pos = { x: -1, y: -1 };
var mousePos = { x: -1, y: -1 };
var isMouseDown = false;
var dragStartPos = { x: -1, y: -1 };

// console.log(w, h);

var board = [
    [new ChessPiece(ChessPiece.PieceTypes.ROOK, "white"), new ChessPiece(ChessPiece.PieceTypes.KNIGHT, "white"), new ChessPiece(ChessPiece.PieceTypes.BISHOP, "white"), new ChessPiece(ChessPiece.PieceTypes.QUEEN, "white"), new ChessPiece(ChessPiece.PieceTypes.KING, "white"), new ChessPiece(ChessPiece.PieceTypes.BISHOP, "white"), new ChessPiece(ChessPiece.PieceTypes.KNIGHT, "white"), new ChessPiece(ChessPiece.PieceTypes.ROOK, "white")],
    [new ChessPiece(ChessPiece.PieceTypes.PAWN, "white"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "white"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "white"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "white"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "white"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "white"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "white"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "white")],
    [],
    [],
    [],
    [],
    [new ChessPiece(ChessPiece.PieceTypes.PAWN, "black"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "black"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "black"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "black"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "black"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "black"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "black"), new ChessPiece(ChessPiece.PieceTypes.PAWN, "black")],
    [new ChessPiece(ChessPiece.PieceTypes.ROOK, "black"), new ChessPiece(ChessPiece.PieceTypes.KNIGHT, "black"), new ChessPiece(ChessPiece.PieceTypes.BISHOP, "black"), new ChessPiece(ChessPiece.PieceTypes.QUEEN, "black"), new ChessPiece(ChessPiece.PieceTypes.KING, "black"), new ChessPiece(ChessPiece.PieceTypes.BISHOP, "black"), new ChessPiece(ChessPiece.PieceTypes.KNIGHT, "black"), new ChessPiece(ChessPiece.PieceTypes.ROOK, "black")],
]

const redrawBoard = () => {
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            ctx.fillStyle = (i + j) % 2 === 0 ? squareColor1 : squareColor2;
            if (i === pos.x && j === pos.y) {
                ctx.fillStyle = (i + j) % 2 === 0 ? highlightColor1 : highlightColor2;
            }

            ctx.fillRect(i * w / 8, j * h / 8, w / 8, h / 8);
        }
    }

    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            const piece = board[j][i];
            if (piece != undefined) {
                console.log(pieceImages)
                console.log(piece.imageString)
                console.log(pieceImages[piece.imageString])
                ctx.drawImage(pieceImages[piece.imageString], i * w / 8, j * h / 8, w / 8, h / 8);
            }
        }
    }
}

const moveMouse = (e) => {
    if (e != undefined) {
        const rect = c.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const i = Math.floor(x / (w / 8));
        const j = Math.floor(y / (h / 8));

        mousePos = { x: x, y: y };
        pos = { x: i, y: j };

        console.log(isMouseDown ? "Dragging: " : " ", i, j);
        redrawBoard();
    }
}

const leaveMouse = (e) => {
    pos = { x: -1, y: -1 };
    redrawBoard();
}

const drag = (startPos, endPos) => {
    console.log("Dragged from: ", startPos, " to: ", endPos);
}

const changeMouseState = (e) => {
    let state = e.type === "mousedown";
    isMouseDown = state;
    // console.log(state)
    if (state) {
        dragStartPos = { ...pos };
    } else {
        drag(dragStartPos, pos);
        dragStartPos = { x: -1, y: -1 };
    }
}

c.addEventListener("mousemove", moveMouse);
c.addEventListener("mouseleave", leaveMouse);
c.addEventListener("mousedown", changeMouseState, true);
c.addEventListener("mouseup", changeMouseState, false);

redrawBoard()