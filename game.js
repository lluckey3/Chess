const board=document.getElementById("board");
const squares=[];
const labels=[];
const pieces=[];
const pieceTypes=["pawn","rook","knight","bishop","queen","king"];
const colors=["white","black"];

class Game{
  legalMoves=[];
  whiteTurn=true;

  constructor(){
    this.board=createBoard();
    placePieces();
  }
}