const timeDisplay = document.querySelector('#time-display')
const milliseconds = document.querySelector('#milliseconds')
const btn = document.querySelectorAll('button')
const list = document.querySelector('#lap-list')
const lap = document.querySelector('.no-laps')
const startBtn = document.querySelector('#start-btn')
const pauseBtn = document.querySelector('#pause-btn')
const resetBtn = document.querySelector('#reset-btn')
const lapBtn = document.querySelector('#lap-btn')
let lapCount = 0
let isRunning = false
let elapsedTime = 0
let intervalId = null

startBtn.addEventListener('click', function() {
  if (isRunning) return
  
  isRunning = true
  startBtn.disabled = true
  lapBtn.disabled = false
  pauseBtn.disabled = false

  intervalId = setInterval(function(){
    elapsedTime += 10

    let ms = Math.floor((elapsedTime % 1000) / 10)
    let seconds = Math.floor((elapsedTime / 1000) % 60)
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60)

    let formattedMs = ms.toString().padStart(2, '0');
    let formattedSeconds = seconds.toString().padStart(2, '0');
    let formattedMinutes = minutes.toString().padStart(2, '0');

    timeDisplay.textContent = `${formattedMinutes}:${formattedSeconds}:${formattedMs}`
  }, 10)
  
})

pauseBtn.addEventListener('click', function() {
  clearInterval(intervalId)
  isRunning = false
  startBtn.disabled = false
  startBtn.textContent = 'Resume'
  pauseBtn.disabled = true
  lapBtn.disabled = true
})

resetBtn.addEventListener('click', function() {
  clearInterval(intervalId)
  elapsedTime = 0
  isRunning = false
  timeDisplay.textContent = '00:00:00'
  milliseconds.textContent = '000'
  lapCount = 0
  list.innerHTML = '<li class="no-laps">No laps recorded</li>'
  startBtn.textContent = 'Start'
  
  startBtn.disabled = false
  pauseBtn.disabled = true
  lapBtn.disabled = true
})

lapBtn.addEventListener('click', function(){
  lapCount++
  const newLap = document.createElement('li')
  newLap.classList.add('lap-item')
  newLap.innerHTML = `
    <span class="lap-number">Lap ${lapCount}</span>
    <span class="lap-time">${timeDisplay.textContent}</span>
  `
  
  if (lapCount === 1) {
    list.innerHTML = ''
  }
  list.insertBefore(newLap, list.firstChild)
})