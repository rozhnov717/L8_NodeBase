const fs = require("fs").promises
const path = require("path")

async function writeFileAsync(filePath, content) {
  await fs.writeFile(filePath, content, "utf8")
  console.log("Файл успешно записан:", filePath)
}

async function readFileAsync(filePath) {
  const data = await fs.readFile(filePath, "utf8")
  console.log("Содержимое файла:", data)
  return data
}

async function updateFileAsync(filePath, newContent) {
  await fs.writeFile(filePath, newContent, "utf8")
  console.log("Файл обновлён:", filePath)
}

async function clearFileAsync(filePath) {
  await fs.writeFile(filePath, "", "utf8")
  console.log("Файл очищен:", filePath)
}

async function cleanNoiseAsync(filePath) {
  let data = await fs.readFile(filePath, "utf8")
  data = data.replace(/[0-9]/g, "").toLowerCase()
  await fs.writeFile(filePath, data, "utf8")
  console.log("Шум удалён из файла:", filePath)
}

async function copyFileAsync(source, destination) {
  await fs.copyFile(source, destination)
  console.log("Файл скопирован в:", destination)
}

async function createFolderAsync(folderPath) {
  await fs.mkdir(folderPath, { recursive: true })
  console.log("Папка создана:", folderPath)
}

async function removeFolderAsync(folderPath) {
  await fs.rmdir(folderPath, { recursive: true })
  console.log("Папка удалена:", folderPath)
}

async function listFilesAsync(dirPath) {
  const files = await fs.readdir(dirPath)
  console.log("Файлы в директории:", files)
  return files
}

async function removeAllAsync(dirPath) {
  const files = await fs.readdir(dirPath)
  for (const file of files) {
    const fullPath = path.join(dirPath, file)
    const stat = await fs.lstat(fullPath)
    if (stat.isDirectory()) {
      await fs.rmdir(fullPath, { recursive: true })
    } else {
      await fs.unlink(fullPath)
    }
  }
  console.log("Все файлы и папки удалены в:", dirPath)
}

module.exports = {
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  clearFileAsync,
  cleanNoiseAsync,
  copyFileAsync,
  createFolderAsync,
  removeFolderAsync,
  listFilesAsync,
  removeAllAsync
}
