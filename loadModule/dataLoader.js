const fetch = require("node-fetch")

async function loadData(endpoint) {
  try {
    console.log("Загрузка данных...")
    const response = await fetch(`https://jsonplaceholder.typicode.com/${endpoint}`)
    if (!response.ok) {
      throw new Error("Ошибка при загрузке данных")
    }
    const data = await response.json()
    console.log("Данные успешно загружены")
    return { data, isLoading: false, error: null }
  } catch (error) {
    console.log("Ошибка:", error.message)
    return { data: null, isLoading: false, error: error.message }
  }
}

module.exports = { loadData }
