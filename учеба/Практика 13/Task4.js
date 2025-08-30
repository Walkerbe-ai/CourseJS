let list = { "eye": [":",";"], "nose":["-","~"], "mouth":{"happy":[")","D"],"sad":["(","|"]} };
do{
let face = prompt("Введите смайл");
if(face.length > 3 || face.length < 2) {
    alert("Недопустимый формат");
    continue;
}
let eye = face[0];
if(face.length == 2){
    let mouth = face[1];
    if(list.eye.includes(eye) && list.mouth.happy.includes(mouth) ){
        alert("Веселое лицо");
    }
    else if(list.eye.includes(eye) && list.mouth.sad.includes(mouth)){
        alert("Грустное лицо");
    }
    else{ 
        alert("Недопустимый формат");
        continue;
    }
    
}
else{
    let nose = face[1];
    let mouth = face[2];
    if(list.eye.includes(eye) && list.mouth.happy.includes(mouth) && list.nose.includes(nose)){
        alert("Веселое лицо");
    }
    else if(list.eye.includes(eye) && list.mouth.sad.includes(mouth) && list.nose.includes(nose)){
        alert("Грустное лицо");
    }
    else{ 
        alert("Недопустимый формат");
        continue;
    }
}
}
while(confirm("Продолжить?"))