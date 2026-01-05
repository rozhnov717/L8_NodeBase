const { runWithAccess, checkMemory } = require("./os/index")
const fm = require("./modules/fileManager")
const { sortStrings } = require("./sortModule/stringSorter")
const { loadData } = require("./loadModule/dataLoader")

async function main() {
  console.log("=== Проверка ОС ===")
  runWithAccess(process.env.MODE || "user")
  console.log("Свободной памяти больше 4 ГБ:", checkMemory() ? "Да" : "Нет")

  console.log("\n=== Работа с файлами (sync) ===")
  fm.useSyncWrite("./users/names.txt", "Дима\nАлексей\nМария")
  fm.useSyncRead("./users/names.txt")

  console.log("\n=== Работа с файлами (async) ===")
  await fm.useAsyncWrite("./users/emails.txt", "test@example.com\nuser@mail.com")
  await fm.useAsyncRead("./users/emails.txt")

  console.log("\n=== Сортировка строк ===")
  sortStrings(["яблоко", "банан ", " груша", "апельсин"])

  console.log("\n=== Загрузка данных ===")
  const result = await loadData("users")
  console.log("Количество загруженных пользователей:", result.data.length)
}

main()
