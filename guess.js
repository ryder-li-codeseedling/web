// 產生 min ~ max 之間的隨機整數（第 10 課）
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


function getRank(tries) {
  if (tries <= 5) {
    return "天才"
  } else if (tries <= 8) {
    return "很厲害"
  } else {
    return "加油"
  }

}

function check(input, answer, ansMaxium) {
  let guess = Number(input);

  if (input === null) {
    alert("下次再來挑戰！答案是 " + answer);
    return 1;
  } else if (Number.isNaN(guess) || guess < 1 || guess > ansMaxium) {
    alert("請輸入 1～100 之間的數字喔！");
    return 2;
  }
}

function answerCheck(guess, answer, tries) {
  if (guess > answer) {
    alert(guess + " 太大了！再小一點 ⬇️");
  } else if (guess < answer) {
    alert(guess + " 太小了！再大一點 ⬆️");
  } else {
    alert("🎉 答對了！");
    let rank = getRank(tries);
    alert("試了" + tries + "次，" + rank);
    return 0
  }
}

function difficult(difficulty) {
  if (difficulty == 1) {
    console.log('break 1')
    return 10
  } else if (difficulty == 2) {
    console.log('break 2')
    return 100
  } else if (difficulty == 3) {
    return 1000
  } else {
    const difficulty = prompt("難度選擇(1:簡單1~10, 2:普通1~100, 3:困難1~1000)");
    return difficult(difficulty)
  }
}

const records = []


function playOneRound() {

  //difficulty
  const difficulty = prompt("難度選擇(1:簡單1~10, 2:普通1~100, 3:困難1~1000)");

  let difficultyResult = difficult(difficulty)
  console.log('ds', difficultyResult)
  const answer = randomInt(1, difficultyResult);
  console.log("（作弊模式）答案是：" + answer);

  let guess = 0
  let tries = 0


  //game
  while (guess !== answer) {
    if (tries < 10) { 

      //player guess
      const input = prompt("我想了一個 1～" + difficultyResult + "的數字，猜猜看是多少？");
      console.log("玩家猜：" + guess);


      let checkResult = check(input, answer, difficultyResult)


      //check
      if (checkResult === 1) {
        break
      } else if (checkResult === 2) {
        continue
      }

      guess = Number(input)

      if (records.includes(guess)) {
        alert("你猜過這個答案了!!再猜一個")
        continue
      }
      records.push(guess)
      tries++

      //answer check
      ansResult = answerCheck(guess, answer, tries)
      if (ansResult === 0) {
        break
      }
    } else {
      alert("GAME OVER!!")
      break
    }
  }
}

let playAgain = true;



while (playAgain) {
  playOneRound();
  // console.log(records)
  // console.log(records.join("、"))
  alert("你猜了:" + String(records.join('、')))
  playAgain = confirm("要再玩一次嗎？");
}

alert("謝謝你的遊玩，掰掰！👋");

