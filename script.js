document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();
});
//17
let block = 100;
let area = document.querySelector("[data-js='t17-area']");
let interval_ms_spawn = 1000;
function spawnBlock(x, y){
  let div = document.createElement("div")
  div.className = "target-div"
  div.style.left = `${x}px`
  div.style.top = `${y}px`
  area.append(div)
}
function task17(){
  setInterval(() => {
    let maxX = Math.max(0, area.clientWidth-100)
    let maxY = Math.max(0, area.clientHeight-100)
    let xRandom = Math.floor(Math.random() * maxX)
    let yRandom = Math.floor(Math.random() * maxY)
    spawnBlock(xRandom, yRandom);
  }, interval_ms_spawn);
}
task17()

//18
let area2 = document.querySelector("[data-js='t18-area']")
let rect2 = area2.getBoundingClientRect()
let width2 = rect2.width

function spawnBlock2(){
  let div2 = document.createElement("div")
  div2.className = "target-div2"
  area2.append(div2)
  div2.style.left = `${width2}px`
  div2.style.left = area2.clientWidth + "px"
  div2.style.top = "0px"
  requestAnimationFrame(() => moveBlock2(div2))
}

function moveBlock2(div2){
  let left2 = parseInt(div2.style.left)
  let newLeft2 = left2 - 1
  div2.style.left = `${newLeft2}px`

  if (newLeft2 + div2.offsetWidth <= 0){
    div2.remove()
    return
  }

  requestAnimationFrame(() => moveBlock2(div2))
}
setInterval(spawnBlock2, 2500)

//19
let area3 = document.querySelector("[data-js='t19-area']")

function spawnBlock3(){
  let div3 = document.createElement("div")
  div3.className = "target-div3"
  area3.append(div3)

  let x3 = area3.clientWidth
  let maxY3 = Math.max(0, area3.clientHeight - 100)
  let y3 = Math.floor(Math.random() * (maxY3 + 1))

  div3.style.left = x3 + "px"
  div3.style.top = y3 + "px"

  requestAnimationFrame(() => moveBlock3(div3))
}

function moveBlock3(div3){
  let x3 = parseInt(div3.style.left) || 0
  x3 = x3 - 1
  div3.style.left = x3 + "px"

  if (x3 + div3.offsetWidth <= 0){
    div3.remove()
    return
  }

  requestAnimationFrame(() => moveBlock3(div3))
}

setInterval(spawnBlock3, 2500)
//20
let area20 = document.querySelector("[data-js='t20-area']")
let scoreOut20 = document.querySelector("[data-js='t20-score']")

let score20 = 0
let interval20 = 1000

function spawnBlock20(x, y){
  let div20 = document.createElement("div")
  div20.className = "target-div20"

  div20.style.left = x + "px"
  div20.style.top = y + "px"

  div20.addEventListener("click", function(){
    score20 = score20 + 1
    scoreOut20.textContent = score20
    div20.remove()
  })

  area20.append(div20)
}

function task20(){
  setInterval(function(){
    let maxX20 = Math.max(0, area20.clientWidth - 100)
    let maxY20 = Math.max(0, area20.clientHeight - 100)

    let x20 = Math.floor(Math.random() * maxX20)
    let y20 = Math.floor(Math.random() * maxY20)

    spawnBlock20(x20, y20)
  }, interval20)
}

task20()
//21
let area21 = document.querySelector("[data-js='t21-area']")
let scoreOut21 = document.querySelector("[data-js='t21-score']")
let livesOut21 = document.querySelector("[data-js='t21-lives']")
let gameOver21 = document.querySelector("[data-js='t21-game-over']")
let restartBtn21 = document.querySelector("[data-js='t21-restart']")

let score21 = 0
let lives21 = 3
let spawnMs21 = 1000

let intervalId21 = 0
let playing21 = false

function updateUI21(){
  scoreOut21.textContent = score21
  livesOut21.textContent = lives21
}

function spawnBlock21(){
  if (!playing21) return

  let div21 = document.createElement("div")
  div21.className = "target-div21"
  area21.append(div21)

  div21.style.left = area21.clientWidth + "px"

  let maxY21 = Math.max(0, area21.clientHeight - 100)
  let y21 = Math.floor(Math.random() * (maxY21 + 1))
  div21.style.top = y21 + "px"

  div21.addEventListener("click", function(){
    if (!playing21) return
    score21 = score21 + 1
    updateUI21()
    div21.remove()
  })

  requestAnimationFrame(() => moveBlock21(div21))
}

function moveBlock21(div21){
  if (!playing21) return
  if (!div21.isConnected) return

  let x21 = parseInt(div21.style.left) || 0
  let newX21 = x21 - 1
  div21.style.left = newX21 + "px"

  if (newX21 + div21.offsetWidth <= 0){
    div21.remove()
    lives21 = lives21 - 1
    updateUI21()
    if (lives21 === 0){
      stop21()
    }
    return
  }

  requestAnimationFrame(() => moveBlock21(div21))
}

function start21(){
  playing21 = true
  gameOver21.hidden = true
  intervalId21 = setInterval(spawnBlock21, spawnMs21)
  spawnBlock21()
}

function stop21(){
  playing21 = false
  clearInterval(intervalId21)
  gameOver21.hidden = false
}

function reset21(){
  let blocks21 = area21.querySelectorAll(".target-div21")
  blocks21.forEach(b => b.remove())
  score21 = 0
  lives21 = 3
  updateUI21()
  start21()
}

restartBtn21.addEventListener("click", reset21)

updateUI21()
start21()
