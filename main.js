const board=document.getElementById("board");
const squares=[];
const labels=[];
const pieces=[];
const pieceTypes=["pawn","rook","knight","bishop","queen","king"];
const colors=["white","black"];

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

      square.dataset.position=`${String.fromCharCode(97+j)}${8-i}`;
      square.dataset.row=i;
      square.dataset.col=j;

      // Create column labels
      if(i===7){
        const label=document.createElement("span");
        label.className="coordinate";
        label.textContent=`${String.fromCharCode(97+j)}`;
        if((i+j)%2===0)label.classList.add("darkText");
        else label.classList.add("lightText");
        labels.push(label);
        square.appendChild(label);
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
        square.appendChild(label);
      }
      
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
      piece.id=`${color}-${pieceTypes[0]}`;
      piece.className="piece";
      piece.dataset.type=pieceTypes[0];
      piece.dataset.color=color;
      piece.dataset.position=`${String.fromCharCode(97+i)}${color==="white"?"7":"2"}`;

      let icon = document.createElement("img");
      icon.src=`pieces/${piece.dataset.color}-${piece.dataset.type}.png`;
      icon.alt=`${piece.dataset.type}`;

      piece.appendChild(icon);
      pieces.push(piece);
      squares.find(square => square.dataset.position === piece.dataset.position).appendChild(piece);
    }

    // Place other pieces LEFT
    for(let i=1;i<pieceTypes.length-2;i++){
      const piece=document.createElement("div");
      piece.id=`${color}-${pieceTypes[i]}`;
      piece.className="piece";
      piece.dataset.type=pieceTypes[i];
      piece.dataset.color=color;
      piece.dataset.position=`${String.fromCharCode(97+i-1)}${color==="white"?"8":"1"}`;

      let icon = document.createElement("img");
      icon.src=`pieces/${piece.dataset.color}-${piece.dataset.type}.png`;
      icon.alt=`${piece.dataset.type}`;

      piece.appendChild(icon);
      pieces.push(piece);
      squares.find(square => square.dataset.position === piece.dataset.position).appendChild(piece);
    }

    // Place other pieces RIGHT
    for(let i=1;i<pieceTypes.length-2;i++){
      const piece=document.createElement("div");
      piece.id=`${color}-${pieceTypes[i]}`;
      piece.className="piece";
      piece.dataset.type=pieceTypes[i];
      piece.dataset.color=color;
      piece.dataset.position=`${String.fromCharCode(97+(8-i))}${color==="white"?"8":"1"}`;

      let icon = document.createElement("img");
      icon.src=`pieces/${piece.dataset.color}-${piece.dataset.type}.png`;
      icon.alt=`${piece.dataset.type}`;

      piece.appendChild(icon);
      pieces.push(piece);
      squares.find(square => square.dataset.position === piece.dataset.position).appendChild(piece);
    }

    // Place king and queen
    for(let i=pieceTypes.length-2;i<pieceTypes.length;i++){
      const piece=document.createElement("div");
      piece.id=`${color}-${pieceTypes[i]}`;
      piece.className="piece";
      piece.dataset.type=pieceTypes[i];
      piece.dataset.color=color;
      piece.dataset.position=`${String.fromCharCode(97+(i===pieceTypes.length-2?3:4))}${color==="white"?"8":"1"}`;

      let icon = document.createElement("img");
      icon.src=`pieces/${piece.dataset.color}-${piece.dataset.type}.png`;
      icon.alt=`${piece.dataset.type}`;

      piece.appendChild(icon);
      pieces.push(piece);
      squares.find(square => square.dataset.position === piece.dataset.position).appendChild(piece);
    }
  }
}

createBoard();
placePieces();