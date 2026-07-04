const tbx = document.getElementById("tbx");
const fh = document.getElementById("fh");
const cel = document.getElementById("cel");
const res = document.getElementById("res");

let temp;




function convert(){

    if(fh.checked){
        temp = Number(tbx.value);
        temp = temp * 9/5 + 32;
        res.textContent = temp.toFixed(1) + "ᴼF";

    }
    else if(cel.checked){
        temp = Number(tbx.value);
        temp = (temp-32)*(5/9);
        res.textContent = temp.toFixed(1) + "ᴼC";

    }
    else{
        res.textContent = "Select a unit"
    }
    
}