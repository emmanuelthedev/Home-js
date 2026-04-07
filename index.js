// RANDOM PASSWORD GENERATOR

let passwordLength = 15;
let includeLowercase = true;
let includeUppercase = true;
let includeSymbols = true;
let includeNumbers = true;

function generatePassword(passwordLength, includeLowercase, includeUppercase, includeSymbols, includeNumbers){

    const lowercaseChars = "abcdefghijklmnopqrstuvwkyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const symbolChars = "!£$%^&*()_+=#@'/?'";
    const numberChars = "0123456789";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

    if(passwordLength <= 0){
        return "Password length cannot be less than 1";
    }
    if(allowedChars.length === 0){
        return "Please select a least one allowed character";
    }

    for(let i = 0; i < passwordLength; i++){
        let randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }
    
    return password;
}

const password = generatePassword(passwordLength, includeLowercase, includeUppercase, includeSymbols, includeNumbers);

console.log(`Generated Password: ${password}`);