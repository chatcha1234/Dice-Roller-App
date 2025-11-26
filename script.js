const diceDisplay = document.getElementById("diceDisplay");
const rollButton = document.getElementById("rollButton");
const historyList = document.getElementById("historyList");
const noHistoryMessage = document.getElementById("noHistoryMessage");

const dotPositions = {
    1: [{cx: 50, cy: 50},
    ],
    2: [{cx: 25, cy: 25},
        {cx: 75, cy: 75},
    ],
    3: [{cx: 25, cy: 25},
        {cx: 50, cy: 50},
        {cx: 75, cy: 75},
    ],
    4: [{cx: 25, cy: 25},
        {cx: 75, cy: 25},
        {cx: 25, cy: 50},
        {cx: 75, cy: 50},
    ],
    5: [{cx: 25, cy: 25},
        {cx: 75, cy: 25},
        {cx: 25, cy: 50},
        {cx: 75, cy: 50},
        {cx: 25, cy: 75},
    ],
    6: [{cx: 25, cy: 25},
        {cx: 75, cy: 25},
        {cx: 25, cy: 50},
        {cx: 75, cy: 50},
        {cx: 25, cy: 75},
        {cx: 75, cy: 75}
    ],
};

function createDiceSVG(value){
    const dots = dotPositions[value] || dotPositions[1];
    const circles = dots
    .map(
        (d) => 
            `<circle cx="${d.cx}" cy="${d.cy}" r="10" fill="#4ADE80"></circle>`
    )
    .join("");

    return `
    <svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="15" ry="15" fill="#333"></rect>
        ${circles}
    </svg>
    `;
}
function createSmileSVG(value){
    const colors = {
        1: {face: '#FDE68A', stroke: '#F59E0B'},
        2: {face: '#BFDBFE', stroke: '#3B82F6'},
        3: {face: '#D1FAE5', stroke: '#10B981'},
        4: {face: '#FECACA', stroke: '#EF4444'},
        5: {face: '#FDE68A', stroke: '#F59E0B'},
        6: {face: '#E9D5FF', stroke: '#7C3AED'},
    };
    const c = colors[value] || colors[1];

    let eyes = '';
    let mouth = '';

    switch(value){
        case 1:
            eyes = `<circle cx="-15" cy="-10" r="4" fill="#111"/><circle cx="15" cy="-10" r="4" fill="#111"/>`;
            mouth = `<path d="M -14 6 Q 0 18 14 6" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/>`;
            break;
        case 2:
            eyes = `<circle cx="-15" cy="-12" r="4" fill="#111"/><circle cx="15" cy="-12" r="4" fill="#111"/>`;
            mouth = `<path d="M -18 6 Q -6 26 0 18 Q 6 26 18 6" stroke="#111" stroke-width="2" fill="#FFF"/>`;
            break;
        case 3:
            eyes = `<rect x="-19" y="-14" width="8" height="4" rx="2" fill="#111" transform="translate(19,0) scale(-1,1)"/>` +
                   `<rect x="11" y="-14" width="8" height="4" rx="2" fill="#111"/>`;
            mouth = `<path d="M -12 8 Q 0 10 12 8" stroke="#111" stroke-width="2" fill="none" stroke-linecap="round"/>`;
            break;
        case 4:
            eyes = `<circle cx="-12" cy="-10" r="4" fill="#111"/><circle cx="12" cy="-10" r="4" fill="#111"/>`;
            mouth = `<path d="M -14 14 Q 0 2 14 14" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/>`;
            break;
        case 5:
            eyes = `<path d="M -20 -10 q 6 6 12 0" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/>` +
                   `<circle cx="15" cy="-10" r="4" fill="#111"/>`;
            mouth = `<path d="M -12 6 Q 0 22 12 6" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/>`;
            break;
        case 6:
            eyes = `<circle cx="-14" cy="-12" r="4" fill="#111"/><circle cx="14" cy="-12" r="4" fill="#111"/>`;
            mouth = `<path d="M -18 6 Q -6 34 0 26 Q 6 34 18 6" stroke="#111" stroke-width="2" fill="#FFF"/>`;
            break;
        default:
            eyes = `<circle cx="-15" cy="-10" r="4" fill="#111"/><circle cx="15" cy="-10" r="4" fill="#111"/>`;
            mouth = `<path d="M -14 6 Q 0 18 14 6" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }

    return `
    <svg viewBox="0 0 100 100" class="w-full h-full">
        <rect width="100" height="100" rx="15" ry="15" fill="#333"></rect>
        <g transform="translate(50,50)">
            <circle cx="0" cy="0" r="36" fill="${c.face}" stroke="${c.stroke}" stroke-width="2"></circle>
            ${eyes}
            ${mouth}
        </g>
    </svg>
    `;
}
function addRollToHistory(result){
    if (noHistoryMessage) noHistoryMessage.remove();
    const item = document.createElement("div");
    item.className = "flex items-center justify-between py-2 border-b border-gray-200 text-gray-700"
    const now = new Date()
    const time = now.toLocaleTimeString([], {
        hour:"2-digit",
        minute: "2-digit",
    })
    item.innerHTML = `<span class= "font-medium">Roll: ${result}</span><span class="text-gray-500 text-sm">${time}</span>`
    historyList.prepend(item)
    if(historyList.children.length > 10) historyList.lastChild.remove();
}
function rollDice(){
    rollButton.disabled = true;
    diceDisplay.classList.add("animate-shake");

    let count = 0;

    const interval = setInterval(() => {
         const temp = Math.floor(Math.random() * 6) + 1;
        // 1 -> 6, include 6
        diceDisplay.innerHTML = createDiceSVG(temp);
        if (++count >= 10) {
            clearInterval(interval);
            const final = Math.floor(Math.random() * 6) + 1;
            diceDisplay.innerHTML = createSmileSVG(final);
            diceDisplay.classList.remove("animate-shake");
            rollButton.disabled = false;
            addRollToHistory(final)

        }
    },100);

}

rollButton.addEventListener("click", rollDice);

diceDisplay.innerHTML = createSmileSVG(1);