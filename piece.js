class ChessPiece {

    static PieceTypes = Object.freeze({
        PAWN: "pawn",
        ROOK: "rook",
        KNIGHT: "knight",
        BISHOP: "bishop",
        QUEEN: "queen",
        KING: "king"
    })

    constructor(type, color) {
        this.type = type;
        this.color = color;
        this.imageString = `${type}_${color}`;
    }

}