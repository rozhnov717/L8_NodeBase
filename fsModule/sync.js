const fs = require("fs")
const path = require("path")

function writeFileSync(filePath, content) {
  fs.writeFileSync(filePath, content, "utf8")
  console.log("Файл успешно записан:", filePath)
}

function readFileSync(filePath) {
  const data = fs.readFileSync(filePath, "utf8")
  console.log("Содержимое файла:", data)
  return data
}

function updateFileSync(filePath, newContent) {
  fs.writeFileSync(filePath, newContent, "utf8")
  console.log("Файл обновлён:", filePath)
}

function clearFileSync(filePath) {
  fs.writeFileSync(filePath, "", "utf8")
  console.log("Файл очищен:", filePath)
}

function cleanNoiseSync(filePath) {
  let data = fs.readFileSync(filePath, "utf8")
  data = data.replace(/[0-9]/g, "").toLowerCase()
  fs.writeFileSync(filePath, data, "utf8")
  console.log("Шум удалён из файла:", filePath)
}

function copyFileSync(source, destination) {
  fs.copyFileSync(source, destination)
  console.log("Файл скопирован в:", destination)
}

function createFolderSync(folderPath) {
  fs.mkdirSync(folderPath, { recursive: true })
  console.log("Папка создана:", folderPath)
}

function removeFolderSync(folderPath) {
  fs.rmdirSync(folderPath, { recursive: true })
  console.log("Папка удалена:", folderPath)
}

function listFilesSync(dirPath) {
  const files = fs.readdirSync(dirPath)
  console.log("Файлы в директории:", files)
  return files
}

function removeAllSync(dirPath) {
  const files = fs.readdirSync(dirPath)
  for (const file of files) {
    const fullPath = path.join(dirPath, file)
    if (fs.lstatSync(fullPath).isDirectory()) {
      fs.rmdirSync(fullPath, { recursive: true })
    } else {
      fs.unlinkSync(fullPath)
    }
  }
  console.log("Все файлы и папки удалены в:", dirPath)
}

module.exports = {
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanNoiseSync,
  copyFileSync,
  createFolderSync,
  removeFolderSync,
  listFilesSync,
  removeAllSync
}
