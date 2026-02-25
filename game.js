let boxes = document.querySelectorAll(".btn");
let resetBtn = document.querySelector("#reset");
let newBtn = document.querySelector("#new-btn");
let msgAlert = document.querySelector(".msg-alert");
let msg = document.querySelector("#msg");
let turnO = true;
const winPatterns = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
boxes.forEach((btn) => {
    btn.addEventListener("click",()=>{
        console.log("Box was clicked");
        if(turnO){
           btn.innerText="O";
           turnO=false;
        }
        else{
            btn.innerText="X";
            turnO=true;
        }
        btn.disabled=true;
        checkWin();
    });
    
});
const checkWin = () => {
    for(let pattern of winPatterns){
        const [a,b,c] = pattern;
        if(boxes[a].innerText && boxes[a].innerText === boxes[b].innerText && boxes[a].innerText === boxes[c].innerText){
            msg.innerText = `Player ${boxes[a].innerText} wins!`;
            msgAlert.classList.remove("hide");
            disableAllButtons();
            return;
        }
}
    if([...boxes].every(btn => btn.innerText)){
        msg.innerText = "It's a draw!";
        msgAlert.classList.remove("hide");
    }
};
const disableAllButtons = () => {
    boxes.forEach(btn => btn.disabled = true);
};
resetBtn.addEventListener("click",()=>{
    boxes.forEach(btn => {
        btn.innerText="";
        btn.disabled=false;
    });
    msgAlert.classList.add("hide");
    turnO=true;
});
newBtn.addEventListener("click",()=>{
    boxes.forEach(btn => {
        btn.innerText="";
        btn.disabled=false;
    });

    msgAlert.classList.add("hide");
    turnO=true;
});

