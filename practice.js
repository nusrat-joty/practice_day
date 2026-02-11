//Grade Chcek

var result = 70;

if (result < 0) 
    {
    console.log("Failed");
} 
else if (result >= 0 && result < 40) 
    {
    console.log("Grade C ");
} 
else if (result >= 40 && result < 60) 
    {
    console.log("Fgrade B ");
} 
else if (result >= 60 && result < 70) 
    {
    console.log("Grade A- ");
}
else if (result >= 70 && result < 79) 
    {
    console.log("Grade A");
}
else if (result >= 80 && result < 100) 
    {
    console.log("Grade A+");
}
else
    {
    console.log("Wrong Entry");
} 
 



//Even Odd 

var number = 15;
if (number % 2 == 0) 
{
  console.log("Even");
} 
else if (number % 2 == 1) 
{
  console.log("Odd");
} 
else 
{
  console.log("Incorrect");
}




//Leap Year check

function leap_Year(year) 
{
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)
    console.log("LeapYear");
  else
    console.log("Not LeapYear");
}

leap_Year(1976);




//3&5 Divided chcek

let result = [];
for (let i = 1; i <= 50; i++) 
{
  if (i % 3 === 0 && i % 5 === 0) 
result.push(i);
}
console.log(result);




//Longest Name 

const chcek_long = (array) => {
    let long_Name = array[0];

    for (let i = 0; i < array.length; i++) 
        {
        const element = array[i];

        if (element.length>long_Name.length) 
        {
            long_Name = element;
        }
        
    }

    return long_Name;
    
}

const frinds=["rahim", "karim", "abdul", "sadsd", "heroAlom"];
const friend = chcek_long(frinds);

console.log(friend);



//biggest Number

var number = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
let max = Math.max(...number);
console.log(max);
