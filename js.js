
// Task 1

// let number = 0;
// const num = document.getElementById("count")
// const add = document.getElementById("add")
// const sub = document.getElementById("sub")
// const reset = document.getElementById("reset")
// num.innerText = number


// add.addEventListener("click", function(){

// number++
// num.innerText = number

// })
// sub.addEventListener("click", function(){

// if(number>0){
//     number--
//     num.innerText = number
// }
// else{
//     alert("No negative count")
// }

// })
// reset.addEventListener("click", function(){

// if(number>0){
//     number = 0
// num.innerText = number
// }
// else{
//     alert("Already Reset Done")
// }

// })


// task 2

// const textArea = document.getElementById("textArea")
// const textCount = document.getElementById("textCount")
// const word = document.getElementById("word")
// const btn = document.getElementById("submit")

//   btn.style.cursor = "not-allowed"
//   btn.style.backgroundColor = "gray"




// textArea.addEventListener("input", function(){
//    if(textArea.value.length <= 100){
//     textCount.innerText = textArea.value.length
  

// let text = textArea.value;
// let words = text.split(" ");
// word.innerText = words.length

// if(textArea.value.length <=100 && textArea.value.length >0 ){
//     btn.style.cursor = "pointer"
//   btn.style.backgroundColor = "green"
// }
// else{
//      btn.style.cursor = "not-allowed"
//   btn.style.backgroundColor = "gray"
// }


//    }
//    else{
//     textArea.value = textArea.value.slice(0,100)
//     alert("Characters Limit 100")
//     return
//    }







   
// })




// const red = document.getElementById("red")
// const blue = document.getElementById("blue")
// const green = document.getElementById("green")
// const randomColor= document.getElementById("randomColor")
// const resetColor = document.getElementById("resetColor")
// const backGround = document.getElementById("backGround")



// function randomColor() {
//     const hex = "#" + Math.floor(Math.random() * 16777215).toString(16);
//     return hex;
// }


// red.addEventListener("click",function(){

// console.log("red");

// })



// const red = document.getElementById("red")
// const blue = document.getElementById("blue")
// const green = document.getElementById("green")
// const randomColorBtn = document.getElementById("randomColor")
// const resetColor = document.getElementById("resetColor")
// const backGround = document.getElementById("backGround")
// const colorName = document.getElementById("colorName")
// const copy = document.getElementById("copy")
// const colorOfBg = getComputedStyle(backGround).backgroundColor

// function showColor() {
//     colorName.innerHTML = getComputedStyle(backGround).backgroundColor
// }
// function getRandomColor() {
//     const hex = "#" + Math.floor(Math.random() * 16777215).toString(16)
//     return hex
// }


// red.addEventListener("click", function(){

//     backGround.style.backgroundColor = "#FF0000"
//   showColor()
// })
// blue.addEventListener("click", function(){

//     backGround.style.backgroundColor = "#0000FF"
//   showColor()
// })
// green.addEventListener("click", function(){

//     backGround.style.backgroundColor = "#008000"
//   showColor()
// })

// randomColorBtn.addEventListener("click", function(){

//     backGround.style.backgroundColor = getRandomColor()
//   showColor()
// })
// resetColor.addEventListener("click", function(){

//     backGround.style.backgroundColor = ""
// showColor()
// })


// copy.addEventListener("click",function(){
//       navigator.clipboard.writeText(colorName.innerText);
//       alert("color code Copy successful")
// })




// const ojon = document.getElementById("ojon")
// const ucchota = document.getElementById("ucchota")
// const bmiBtn = document.getElementById("bmiBtn")
// const displayBmi = document.getElementById("displayBmi")
// const displayBmiStatus = document.getElementById("displayBmiStatus")






// bmiBtn.addEventListener("click", function(){
//   let ucchotaNum = Number(ucchota.value)
// let ojonN = Number(ojon.value )
// let bmi = ojonN / ((ucchotaNum/100)**2)
// displayBmi.innerText = bmi.toFixed(2)
// if(bmi<18.5){
// displayBmiStatus.innerText = "Underweight"
// }
// else if(bmi>18.5 &&  bmi < 25){
// displayBmiStatus.innerText = "Normal weight"
// }
// else if(bmi>25&&  bmi < 30){
// displayBmiStatus.innerText = "Overweight"
// }
// else {
// displayBmiStatus.innerText = "Obesity range"
// }



// })




// const originalPrice = document.getElementById("originalPrice")
// const discountPercentage = document.getElementById("discountPercentage")
// const disBtn = document.getElementById("disBtn")
// const originalPriceDisplay = document.getElementById("originalPriceDisplay")
// const discountPercentageDisplay = document.getElementById("discountPercentageDisplay")
// const finalPrice = document.getElementById("finalPrice")




// disBtn.addEventListener("click",function(){
//   let originalPriceNum = Number(originalPrice.value)
// let discountPercentageNum = Number(discountPercentage.value)
// let discount =  (originalPriceNum *(discountPercentageNum/100))
// let finalPriceDisplay = originalPriceNum - discount
// if(discountPercentageNum<=100 && discountPercentageNum >=0 && originalPriceNum >0){
//   originalPriceDisplay.innerText = originalPriceNum
//   discountPercentageDisplay.innerText = discount
//   finalPrice.innerText = finalPriceDisplay
// }
// else{
//   alert("Sothik Number bosau")
// }

// console.log(discount);

// })





const unit = document.getElementById("unit")
const billBtn = document.getElementById("billBtn")
const billDisplay = document.getElementById("billDisplay")




billBtn.addEventListener("click", function(){
  const unitNum = Number(unit.value)
if(unitNum <= 100){
let totalPrice = unitNum * 5
billDisplay.innerText = totalPrice
}
else if ( unitNum > 100 && unitNum <= 200){
let fast100 = 100 * 5
let second100 = (unitNum - 100)* 7
  let totalPrice = fast100 + second100
billDisplay.innerText = totalPrice
}
else{
let fast100 = 100 * 5
let second100 = 100 * 7
let otherUnits = (unitNum-200) * 10
  let totalPrice = fast100 + second100 + otherUnits
billDisplay.innerText = totalPrice


}
})