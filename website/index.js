const c = document.getElementById("mainGameCanvas");
const ctx = c.getContext("2d");
const socket = io("http://localhost:3000");

const w = (c.width = window.innerWidth / 2.5);
const h = (c.height = w);

var isBoardFlipped = true;
var pos = { x: -1, y: -1 };
var mousePos = { x: -1, y: -1 };
var isMouseDown = false;
var dragStartPos = { x: -1, y: -1 };
var currentDraggedPiece = undefined;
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

var copyDrawableBoard = undefined;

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

    let currentBoard = copyDrawableBoard != undefined ? copyDrawableBoard : board;
    
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            
            const piece = currentBoard[j][i];
            if (piece != undefined) {

                ctx.drawImage(pieceImages[piece.imageString], i * w / 8, j * h / 8, w / 8, h / 8);
            }
        }
    }

    if(isMouseDown && currentDraggedPiece != undefined) {
        ctx.drawImage(pieceImages[currentDraggedPiece.imageString], mousePos.x - w / 16, mousePos.y - h / 16, w / 8, h / 8);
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

        // console.log(isMouseDown ? "Dragging: " : " ", i, j);
        redrawBoard();
    }
}

const leaveMouse = (e) => {
    pos = { x: -1, y: -1 };
    drag(dragStartPos, { x: -1, y: -1 });
    isMouseDown = false;
    copyDrawableBoard = undefined;
    redrawBoard();
}

const drag = (startPos, endPos) => {
    console.log("Dragged from: ", startPos, " to: ", endPos);
    if((startPos.x === -1 || startPos.y === -1 || endPos.x === -1 || endPos.y === -1) || (startPos.x === endPos.x && startPos.y === endPos.y)) {
        console.log("invalid drag")
        return;
    }
    board[endPos.y][endPos.x] = board[startPos.y][startPos.x];
    board[startPos.y][startPos.x] = undefined;
    redrawBoard();
}

const changeMouseState = (e) => {
    let state = e.type === "mousedown";
    isMouseDown = state;
    if (state) {
        copyDrawableBoard = JSON.parse(JSON.stringify(board));
        console.log(copyDrawableBoard);
        dragStartPos = { ...pos };
        currentDraggedPiece = copyDrawableBoard[dragStartPos.y][dragStartPos.x];
        copyDrawableBoard[dragStartPos.y][dragStartPos.x] = undefined;
    } else {

        drag(dragStartPos, pos);
        dragStartPos = { x: -1, y: -1 };
        copyDrawableBoard = undefined;
        redrawBoard();
    }
}

const startGame = () => {
    c.addEventListener("mousemove", moveMouse);
    c.addEventListener("mouseleave", leaveMouse);
    c.addEventListener("mousedown", changeMouseState, true);
    c.addEventListener("mouseup", changeMouseState, false);

    redrawBoard()
}

loadPieceImages().then(() => {
    startGame();
});