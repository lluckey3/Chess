game = new Game();

function createBoard(){
  for(let i=0;i<8;i++){
    const row=document.createElement("div");
    row.className="row";
    for(let j=0;j<8;j++){

      // Create squares
      const square=document.createElement("div");
      square.className="square";
      if((i+j)%2===0)square.classList.add("light");
      else square.classList.add("dark");

      square.dataset.col=String.fromCharCode(97+j);
      square.dataset.row=8-i;
      square.id=`${square.dataset.col}${square.dataset.row}`

      // Create column labels
      if(i===7){
        const label=document.createElement("span");
        label.className="coordinate";
        label.textContent=`${String.fromCharCode(97+j)}`;
        if((i+j)%2===0)label.classList.add("darkText");
        else label.classList.add("lightText");
        labels.push(label);
        //square.appendChild(label);
      }

      // Create row labels
      if(j===7){
        const label=document.createElement("span");
        label.className="coordinate";
        label.classList.add("level");
        label.textContent=`${8-i}`;
        if((i+j)%2===0)label.classList.add("darkText");
        else label.classList.add("lightText");
        labels.push(label);
        //square.appendChild(label);
      }

      square.addEventListener("dragover", allowDrop);
      square.addEventListener("drop", drop);
      
      squares.push(square);
      row.appendChild(square);
    }
    board.appendChild(row);
  }
}

function placePieces(){
  for(let color of colors){
    // Place pawns
    for(let i=0;i<8;i++){
      const piece=document.createElement("div");
      piece.className="piece";
      piece.dataset.type=pieceTypes[0];
      piece.dataset.color=color;
      piece.dataset.position=`${String.fromCharCode(97+i)}${color==="white"?"7":"2"}`;
      piece.id=`${piece.dataset.color}-${piece.dataset.type}`;

      let icon = document.createElement("img");
      icon.src=`pieces/${piece.dataset.color}-${piece.dataset.type}.png`;
      icon.alt=`${piece.dataset.type}`;

      piece.appendChild(icon);
      pieces.push(piece);
      squares.find(square => square.id === piece.dataset.position).appendChild(piece);
    }

    // Place other pieces LEFT
    for(let i=1;i<pieceTypes.length-2;i++){
      const piece=document.createElement("div");
      piece.className="piece";
      piece.dataset.type=pieceTypes[i];
      piece.dataset.color=color;
      piece.dataset.position=`${String.fromCharCode(97+i-1)}${color==="white"?"8":"1"}`;
      piece.id=`${piece.dataset.color}-${piece.dataset.type}`;

      let icon = document.createElement("img");
      icon.src=`pieces/${piece.dataset.color}-${piece.dataset.type}.png`;
      icon.alt=`${piece.dataset.type}`;

      piece.appendChild(icon);
      pieces.push(piece);
      squares.find(square => square.id === piece.dataset.position).appendChild(piece);
    }

    // Place other pieces RIGHT
    for(let i=1;i<pieceTypes.length-2;i++){
      const piece=document.createElement("div");
      piece.className="piece";
      piece.dataset.type=pieceTypes[i];
      piece.dataset.color=color;
      piece.dataset.position=`${String.fromCharCode(97+(8-i))}${color==="white"?"8":"1"}`;
      piece.id=`${piece.dataset.color}-${piece.dataset.type}`;

      let icon = document.createElement("img");
      icon.src=`pieces/${piece.dataset.color}-${piece.dataset.type}.png`;
      icon.alt=`${piece.dataset.type}`;

      piece.appendChild(icon);
      pieces.push(piece);
      squares.find(square => square.id === piece.dataset.position).appendChild(piece);
    }

    // Place king and queen
    for(let i=pieceTypes.length-2;i<pieceTypes.length;i++){
      const piece=document.createElement("div");
      piece.className="piece";
      piece.dataset.type=pieceTypes[i];
      piece.dataset.color=color;
      piece.dataset.position=`${String.fromCharCode(97+(i===pieceTypes.length-2?3:4))}${color==="white"?"8":"1"}`;
      piece.id=`${piece.dataset.color}-${piece.dataset.type}`;

      let icon = document.createElement("img");
      icon.src=`pieces/${piece.dataset.color}-${piece.dataset.type}.png`;
      icon.alt=`${piece.dataset.type}`;

      piece.appendChild(icon);
      pieces.push(piece);
      squares.find(square => square.id === piece.dataset.position).appendChild(piece);
    }
  }

  pieces.forEach(piece => {
    piece.addEventListener("dragstart", drag);
    piece.draggable = true;

    piece.firstChild.draggable = false;
  });
}

function allowDrop(ev) {
  ev.preventDefault();
}
function drag(ev) {
  const piece = ev.target;
  const pieceColor = piece.dataset.color;
  if ((pieceColor === "white" && game.whiteTurn) || (pieceColor === "black" && !game.whiteTurn)) {
    ev.dataTransfer.setData("text", piece.dataset.position);
    //game.getPossibleMoves(piece, piece.parentNode);
  }
  else {
    ev.preventDefault(); // Prevent dragging if it's not the player's turn
  }
}

function drop(ev) {
  ev.preventDefault();
  let data = ev.dataTransfer.getData("text");
  const piece = pieces.find(p => p.dataset.position === data);
  const targetSquare = ev.currentTarget;

  let state = isOccupied(targetSquare);
  if(!game.legalMoves.includes(targetSquare))return;
  if(state != "blank"){
    while(targetSquare.firstChild){
      targetSquare.removeChild(targetSquare.firstChild);
    }
  }
  targetSquare.appendChild(piece);
  game.whiteTurn = !game.whiteTurn;
  game.legalMoves = [];
  //piece.dataset.position = targetSquareId;
}

function isOccupied(square){
  if(square.querySelector(".piece")){
    const color = square.querySelector(".piece").dataset.color;
    return color;
  }
  return "blank";
}