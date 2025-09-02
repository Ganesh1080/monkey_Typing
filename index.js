let user_data=document.getElementById("user_data");

user_data.innerHTML=user_data.textContent.split("").map(char=>`<span>${char}</span>`).join("");
let split_data=user_data.querySelectorAll("span")
let index=0;
document.body.addEventListener('keyup',(e)=>{
if(e.key==="Backspace"){
    if(index >0){
        index--;
        split_data[index].style.color="black"
    }
    return;
}

    if(index <split_data.length){
        if(split_data[index].textContent===e.key){
            split_data[index].style.color="green";
            
        }else{
            split_data[index].style.color="red";
        }
        index++;
    }
    });