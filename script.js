const diceDisplay = document.getElementById("diceDisplay");
const rollButton = document.getElementById("rollButton");
const historyList = document.getElementById("historyList");
const noHistoryMessage = document.getElementById("noHistoryMessage");

const dotPositions = {
    1: [{ cx: 50, cy: 50 }],
    2: [{ cx: 25, cy: 25 } , { cx: 75, cy: 25 } ,],
    3: [{ cx: 25, cy: 25 } , { cx: 25, cy: 25 } , 
        { cx: 25, cy: 25 } ,] ,
    4: 
}