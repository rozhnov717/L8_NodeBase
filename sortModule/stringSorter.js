function sortStrings(strings) {
  const cleaned = strings.map(str => str.replace(/\s+/g, ""))
  const sorted = cleaned.sort((a, b) => a.localeCompare(b))
  console.log("Отсортированные строки без пробелов:", sorted)
  return sorted
}

module.exports = { sortStrings }
