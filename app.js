

// // num1 = int(input("Enter first number: "))
// // num2 = int(input("Enter second number: "))

// // print("Select operation:")
// // print("1. Add (+)")
// // print("2. Subtract (-)")
// // print("3. Multiply (*)")
// // print("4. Divide (/)")

// // operator = input("Enter your choice (+, -, *, /): ")

// // if (operator == '+':)
// //     result = num1 + num2
// // elif operator == '-':
// //     result = num1 - num2
// // elif operator == '*':
// //     result = num1 * num2
// // elif operator == '/':
// //     if num2 != 0:
// //         result = num1 / num2
// //     else:
// //         result = "Error! Division by zero."
// // else:
// //     result = "Invalid operator."

// // print("Result:", result)






// var subjectLength = +prompt("Enter Subject Length")




// if (isNaN(subjectLength) || subjectLength == "") {
//     alert("Please enter only number")

// }
// else if (subjectLength < 0) {
//     alert("Enter Correct number")

// }
// else {
//     var subjectNames = []
//     var subjectMarks =[]
//     var totalMarks = 100*subjectLength
//     var obtaineMarks =0

//     for (var i = 0; i < subjectLength; i++) {
//         var subName = prompt("Enter Subject Name for "+ i)  
//         if(!isNaN(subName)){
//             alert("please enter only subject name")
//             i -= 1  
//         }
//         else{
//             subjectNames.push(subName)
//         }


//     }

//     for (var j = 0; j < subjectNames.length; j++) {
//         var subMarks = +prompt("Enter Marks of " + subjectNames[j]  + " is  : ")  
//         if(isNaN(subMarks) || subMarks<0 || subMarks>100 ){
//             alert("please enter only subject name")
//             j -= 1  
//         }
//         else{
//             subjectMarks.push(subMarks)
//         }


//     }
    
//     for(var k=0;k<subjectMarks.length;k++){
//         obtaineMarks += Number(subjectMarks[k])
//     }

//     for(var l=0;l<subjectMarks.length;l++){
//         document.writeln("<h1>Marks of "+subjectNames[l] + " is  : " , subjectMarks[l] +"</h1>")

//     }

//     var precentage = obtaineMarks/totalMarks*100
//     document.writeln("<h1>Total marks "+ totalMarks + "</h1>")
//     document.writeln("<h1>Obtainer marks "+ obtaineMarks + "</h1>")
//     document.writeln("<h1>precentage  "+ precentage + "</h1>")





// }



var row = 4;
var col = 4;


for (let index = 0; index < array.length; index++) {
    const element = array[index];
    
}