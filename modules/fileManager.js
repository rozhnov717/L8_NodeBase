const sync = require("../fsModule/sync")
const async = require("../fsModule/async")

function useSyncWrite(filePath, content) {
  sync.writeFileSync(filePath, content)
}

function useSyncRead(filePath) {
  return sync.readFileSync(filePath)
}

async function useAsyncWrite(filePath, content) {
  await async.writeFileAsync(filePath, content)
}

async function useAsyncRead(filePath) {
  return await async.readFileAsync(filePath)
}

function useSyncList(dirPath) {
  return sync.listFilesSync(dirPath)
}

async function useAsyncList(dirPath) {
  return await async.listFilesAsync(dirPath)
}

module.exports = {
  useSyncWrite,
  useSyncRead,
  useAsyncWrite,
  useAsyncRead,
  useSyncList,
  useAsyncList
}
