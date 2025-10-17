const passwordBox=document.getElementById("password")
const length=12
const upperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const lowerCase="abcdefghijklmnopqrstuvwxyz"
const numbers="0123456789"
const symbols="!@#$%^&*()_+~`|}{[]:;?><,./-="
const allCharacters=upperCase+lowerCase+numbers+symbols
function createPassword(){
    let password="";
    while(password.length<length){
        password+=allCharacters[Math.floor(Math.random()*allCharacters.length)]
    }
    passwordBox.value=password
}
async function copyPassword(){
    try{
        await navigator.clipboard.writeText(passwordBox.value)
        alert("Password copied!")
    } catch (error) {
        alert("Failed to copy password.")
    }
}
// where to use async functions
// Clipboard operations (navigator.clipboard.writeText())

// Network requests (fetch())

// Timers (setTimeout, Promises)

// File reading or APIs that return Promises
