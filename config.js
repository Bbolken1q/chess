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

const pieceImages = {
    "pawn_white":   await loadImage("assets/img/pawn_white.svg"),
    "rook_white":   await loadImage("assets/img/rook_white.svg"),
    "knight_white": await loadImage("assets/img/knight_white.svg"),
    "bishop_white": await loadImage("assets/img/bishop_white.svg"),
    "queen_white":  await loadImage("assets/img/queen_white.svg"),
    "king_white":   await loadImage("assets/img/king_white.svg"),
    "pawn_black":   await loadImage("assets/img/pawn_black.svg"),
    "rook_black":   await loadImage("assets/img/rook_black.svg"),
    "knight_black": await loadImage("assets/img/knight_black.svg"),
    "bishop_black": await loadImage("assets/img/bishop_black.svg"),
    "queen_black":  await loadImage("assets/img/queen_black.svg"),
    "king_black":   await loadImage("assets/img/king_black.svg")
}

