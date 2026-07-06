function cipher(text, shift){

    let result = "";

    for(let i=0;i<text.length;i++){

        let ch = text[i];

        if(ch >= 'A' && ch <= 'Z'){

            result += String.fromCharCode(
                ((ch.charCodeAt(0)-65+shift+26)%26)+65
            );

        }
        else if(ch >= 'a' && ch <= 'z'){

            result += String.fromCharCode(
                ((ch.charCodeAt(0)-97+shift+26)%26)+97
            );

        }
        else{

            result += ch;
        }
    }

    return result;
}

function encryptText(){

    let text =
        document.getElementById("message").value;

    let shift =
        parseInt(document.getElementById("shift").value);

    if(isNaN(shift)){
        alert("Enter a valid shift value");
        return;
    }

    document.getElementById("output").innerText =
        cipher(text, shift);
}

function decryptText(){

    let text =
        document.getElementById("message").value;

    let shift =
        parseInt(document.getElementById("shift").value);

    if(isNaN(shift)){
        alert("Enter a valid shift value");
        return;
    }

    document.getElementById("output").innerText =
        cipher(text, -shift);
}

function copyResult(){

    let text =
        document.getElementById("output").innerText;

    navigator.clipboard.writeText(text);

    alert("Copied Successfully!");
}