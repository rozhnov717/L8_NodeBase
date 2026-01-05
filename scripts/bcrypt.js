const bcrypt = require("bcrypt")
const fs = require("fs")
const path = require("path")

async function encryptPasswords(passwords) {
  const logPath = path.join(__dirname, "../logs/bcrypt.log")
  const start = Date.now()

  for (let i = 0; i < passwords.length; i++) {
    const hash = await bcrypt.hash(passwords[i], 10)
    console.log(`Пароль ${i + 1} зашифрован:`, hash)
  }

  const end = Date.now()
  const duration = (end - start) / 1000
  fs.appendFileSync(logPath, `Время шифрования: ${duration} секунд\n`, "utf8")
  console.log("Лог времени записан в:", logPath)
}

const passwords = [
  "pass1","pass2","pass3","pass4","pass5",
  "pass6","pass7","pass8","pass9","pass10",
  "pass11","pass12","pass13"
]

encryptPasswords(passwords)
