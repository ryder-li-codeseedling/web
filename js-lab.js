function spin() {
const r = Math.random();
if(r < 0.1){
    return "🦄"
}else if(r < 0.4){
    return "😺"
}else{
    return "🐤"
}

// 10% 回傳 "🦄"、30% 回傳 "🐱"、60% 回傳 "🐤"
}

let unicorn = 0;
let cat = 0;
let chick = 0;

for (let i = 0; i < 1000; i++) {
const prize = spin();
if(prize === "🦄"){
    unicorn += 1
}else if(prize === "😺"){
    cat += 1
}else{
    chick += 1
}
// 依照抽到的東西，幫對應的計數器 +1
}

console.log("🦄 " + unicorn + " 次");
console.log("🐱 " + cat + " 次");
console.log("🐤 " + chick + " 次");