
var input;
var output;
var arr1;
var arr2;
var code;
var mappatura;
var convertitore;


 mappatura = {
    "A" : ".-", "B" : "-...","C" : "-.-.", "D" : "-..",
    "E" : ".", "F" : "..-.", "G" : "--.", "H" : "....",
    "I" : "..", "J" : ".---", "K" : "-.-", "L" : ".-..",
    "M" : "--", "N" : "-.", "O" : "---", "P" : ".--.",
    "Q" : "--.-", "R" : ".-.", "S" : "...", "T" : "-",
    "U" : "..-", "V" : "...-", "W" : ".--", "X" : "-..-",
    "Y" : "-.--", "Z" : "--..",
    
    
    "0" : "-----",
    "1" : ".----", "2" : "..---", "3" : "...--",
    "4" : "....-", "5" : ".....", "6" : "-....",
    "7" : "--...", "8" : "---..", "9" : "----."
}




function codemorse(){
    try{
       input = document.getElementById("input").value;
       input = input.toUpperCase();
       arr1 = input.split("");
       arr2 = arr1.map( function (x){

     if(mappatura [x]){
         return mappatura [x];
        }

    else{
         return x;
       } 
    });

        code = arr2.join(" ");
         document.getElementById("output").value = code;
    }

    catch (e){
        alert("codemorse" + e)
    }
}


function gestoreLoad(){
    try{   
        input = document.getElementById("input");
        output = document.getElementById("output");
        convertitore = document.getElementById("convertitore");
        convertitore.onclick = codemorse;
    } catch (e) { 
        alert ("gestoreLoad"+ e);
    }
}  
     
window.onload = gestoreLoad;
   