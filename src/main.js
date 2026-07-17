
const btnadd = document.querySelector("#btnadd")
const btnsub = document.querySelector("#btnsub")
const btnmul = document.querySelector("#btnmul")
const btndiv = document.querySelector("#btndiv")
const result = document.querySelector("#result")
const num1 = document.querySelector("#num1")
const num2 = document.querySelector("#num2")

const add = (a, b) => a + b
const sub = (a, b) => a - b
const mul = (a, b) => a * b
const div = (a, b) => {
  if (b === 0) {
    return "Nima qilyapsan, o'qimaganmisan?!"
  }
  return a / b
}

// Input qiymatlarini olish va tozalash funksiyasi
const getValues = () => {
  const v1 = Number(num1.value) || 0 // Agar bo'sh bo'lsa, 0 oladi
  const v2 = Number(num2.value) || 0
  return { v1, v2 }
}

btnadd.addEventListener("click", () => {
  const { v1, v2 } = getValues()
  result.textContent = add(v1, v2)
})

btnsub.addEventListener("click", () => {
  const { v1, v2 } = getValues()
  result.textContent = sub(v1, v2)
})

btnmul.addEventListener("click", () => {
  const { v1, v2 } = getValues()
  result.textContent = mul(v1, v2)
})

btndiv.addEventListener("click", () => {
  const { v1, v2 } = getValues()
  result.textContent = div(v1, v2)
})
