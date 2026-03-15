const squareColor1 = "#c7eabb";
const squareColor2 = "#ecf3d6";
const highlightColor1 = "#aee09c";
const highlightColor2 = "#eafaba";
const moveHighlightColor = "#a9a9a9";
const pieceColorWhite = "#ffffff";
const pieceColorBlack = "#000000";
const pieceColorWhiteHighlight = "#ffffff";
const pieceColorBlackHighlight = "#000000";
const pieceColorWhiteMoveHighlight = "#ffffff";
const pieceColorBlackMoveHighlight = "#000000";

const loadImage = src =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });

let pieceImages = {};

async function loadPieceImages() {
    const images = await Promise.all([
        loadImage("assets/img/pawn_white.svg"),
        loadImage("assets/img/rook_white.svg"),
        loadImage("assets/img/knight_white.svg"),
        loadImage("assets/img/bishop_white.svg"),
        loadImage("assets/img/queen_white.svg"),
        loadImage("assets/img/king_white.svg"),
        loadImage("assets/img/pawn_black.svg"),
        loadImage("assets/img/rook_black.svg"),
        loadImage("assets/img/knight_black.svg"),
        loadImage("assets/img/bishop_black.svg"),
        loadImage("assets/img/queen_black.svg"),
        loadImage("assets/img/king_black.svg")
    ]);

    pieceImages = {
        pawn_white: images[0],
        rook_white: images[1],
        knight_white: images[2],
        bishop_white: images[3],
        queen_white: images[4],
        king_white: images[5],
        pawn_black: images[6],
        rook_black: images[7],
        knight_black: images[8],
        bishop_black: images[9],
        queen_black: images[10],
        king_black: images[11]
    };
}