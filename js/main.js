// 1- Write a program that allow to user enter number then printit

/*var num = window.prompt('Enter a number: ');
console.log(num);*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 2- Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no

/*
var num = window.prompt('Enter a number: ');
if (num % 3 == 0 || num % 4 == 0) {
    console.log('YES');
}else{
    console.log('NO !');
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 3- Write a program that allows the user to insert 2 integers then print the max

/*
var num1 = window.prompt('Enter the first number: ');
var num2 = window.prompt('Enter the second number: ');

if (num1 > num2) {
    console.log(num1);
}else if(num2 > num1){
    console.log(num2);
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.

/*
var num = window.prompt('Enter a number: ');

if (num < 0) {
    console.log('Negative');
}else{
    console.log('Positive');
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 5- Write a program that take 3 integers from user then print the max element and the min element.

/*
var num1 = window.prompt('Enter the first number: ');
var num2 = window.prompt('Enter the second number: ');
var num3 = window.prompt('Enter the third number: ');

var max = num1;
var min = num1;

if (num2 > max) {
    max = num2;
}if(num2 < min){
    min = num2;
}if(num3 > max){
    max = num3;
}if(num3 < min){
    min = num3;
}
console.log('Max element = ', max);
console.log('Min element = ', min); 
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 6- Write a program that allows the user to insert integer number then check If a number is oven or odd

/*
var num = window.prompt('Enter a number: ');
if (num % 2 == 0) {
    console.log('Even number');
}else{
    console.log('Odd number');
    
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant

/*
var letter = window.prompt('Enter a letter: ');
if (letter == 'a' ||letter == 'e' ||letter == 'u' ||letter == 'i' ||letter == 'o' ){
    console.log('Vowel');
}else{
    console.log('Consonant');
    
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 9- Write a program that allows user to insert integer then print all numbers between 1 to that’s number

/*
var num = window.prompt('Enter a number: ');
for(var i=1 ; i <= num ; i++){
    console.log(i);
}
*/

// 10- Write a program that allows user to insert integerthen print a multiplication table up to 12.

/*
var num = window.prompt('Enter a number: ');

for(var i = 1 ; i<=12 ; i++){
    console.log(num*i);
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 11- Write a program that allows to user to insert number then print all even numbers between 1 to this number

/*
var num = window.prompt('Enter a number: ');

for(var i = 2 ; i <= num ; i++){
    if (i % 2 == 0) {
        console.log(i);
    }    
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 12- Write a program that take two integers then print the power

/*
var num1 = window.prompt('Enter the first number: ');
var num2 = window.prompt('Enter the second number: ');

console.log(num1 ** num2);
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 12- Write a program to enter marks of five subjects and calculate total, average and percentage.

/*
var sub1 = Number (window.prompt('Enter the first subject mark: '));
var sub2 = Number (window.prompt('Enter the second subject mark: '));
var sub3 = Number (window.prompt('Enter the third subject mark: '));
var sub4 = Number (window.prompt('Enter the fourth subject mark: '));
var sub5 = Number (window.prompt('Enter the fifth subject mark: '));

var sum = sub1 + sub2 + sub3 + sub4 + sub5 ;
var avg = sum / 5 ;
var percent = (sum/500) *100

console.log(sum);
console.log(avg);
console.log(percent);
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 13-Write a program to input month number and print number of days in that month.

/*
var month = Number(window.prompt('Enter month number: '))


if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12 ) {
    console.log('Days in month = 31');
    
}else if(month == 4 || month == 6 || month == 9 || month == 11){
    console.log('Days in month = 30');
    
}else if(month == 2){
    console.log('Days in month = 28');
    
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/
// 14- Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer, Find percentage and grade

/*
var Physics = Number (window.prompt('Enter subject mark: '));
var Chemistry = Number (window.prompt('Enter subject mark: '));
var Biology = Number (window.prompt('Enter subject mark: '));
var Mathematics = Number (window.prompt('Enter subject mark: '));
var Computer = Number (window.prompt('Enter subject mark: '));

var totalMarks = Physics + Chemistry + Biology + Mathematics + Computer;
var percent = (totalMarks / 500)*100;

console.log(percent);


if (percent >= 90) {
    console.log('Grade: A');
    
}else if(percent >= 80){
    console.log('Grade B');
    
}else if(percent >= 70){
    console.log('Grade C');
    
}else if(percent >= 60){
    console.log('Grade D');
    
}else if(percent >= 40){
    console.log('Grade E');
    
}else if(percent < 40){
    console.log('Grade F');

}
*/

/*-------------------------------------------------Switch Cases-------------------------------------------------------*/

// 15- Write a program to print total number of days in month

/*
var month = Number(window.prompt('Enter month number: '));

switch (month) {
    case 1 || 3 || 5 || 7 || 8 || 10 || 12:
        console.log('Days in month = 31');

        break;

    case 4 || 6 || 9 || 11:
        console.log('Days in month = 30');
        
        break;
    
    case 2 :
        console.log('Days in month = 28');
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 16- Write a program to check whether an alphabet is vowel or consonant

/*
var letter = window.prompt('Enter a letter: ');

switch (letter) {
    case 'a':
    case 'e':
    case 'u':
    case 'i':
    case 'o':
        console.log('Vowel');
        
        break;

    default:
        console.log('Consonant');
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 17- Write a program to find maximum between two numbers

/*
var num1 = Number(window.prompt('Enter a number: '));
var num2 = Number(window.prompt('Enter a number: '));

switch (true) {
    case (num1 > num2):
        console.log('Max number is: ' + num1);
    
        break;

    case (num2 > num1):
        console.log('Max number is: ' + num2);
        
        break;
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 18- Write a program to check whether a number is even or odd

/*
var num = Number(window.prompt('Enter a number: '));

switch (true) {
    case (num % 2 == 0) :
        console.log('Even number');
        break;

    default:
        console.log('Odd number');
        
        break;
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 19- Write a program to check whether a number is positive or negative or zero

/*
var num = Number(window.prompt('Enter a number: '));

switch (true) {
    case (num > 0):
        console.log('Positive');
        
        break;
    case (num < 0):
        console.log('Negative');
        break;

    default:
        console.log('ZERO');
        
        break;
}
*/

/*--------------------------------------------------------------------------------------------------------------------*/

// 20- Write a program to create Simple Calculator

/*
var num1 = Number(window.prompt('Enter the first number: '));
var num2 = Number(window.prompt('Enter the second number: '));
var operator = window.prompt('+ , - , * , /');

switch (operator) {
    case '+':
        console.log(num1 + ' + ' + num2 + ' = ' + (num1 + num2));
        break;
    case '-':
        console.log(num1 + ' - ' + num2 + ' = ' + (num1 - num2));
        break;
    case '*':
        console.log(num1 + ' * ' + num2 + ' = ' + (num1 * num2));
        break;
    case '/':
        if(num2 !== 0){
            console.log(num1 + ' / ' + num2 + ' = ' + (num1 / num2));
        }else{
            console.log('Error!! , you can not divide by zero.');
        }

        break;
}
*/