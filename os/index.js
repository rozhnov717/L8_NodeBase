const os = require("os")

function showOSInfo() {
  console.log("Платформа:", os.platform())
  console.log("Свободная память (МБ):", (os.freemem() / 1024 / 1024).toFixed(2))
  console.log("Домашняя директория:", os.homedir())
  console.log("Имя компьютера:", os.hostname())
  console.log("Сетевые интерфейсы:", os.networkInterfaces())
}

function checkMemory() {
  const freeGB = os.freemem() / 1024 / 1024 / 1024
  return freeGB > 4
}

function runWithAccess(mode) {
  if (mode === "admin") {
    showOSInfo()
  } else {
    console.log("Доступ запрещён. Требуется режим admin.")
  }
}

module.exports = { showOSInfo, checkMemory, runWithAccess }
