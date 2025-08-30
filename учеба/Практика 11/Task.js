let place = 1;
function Runner(name) {
    this.name = name;
    this.distance = 0;
    this.path = "";
    this.place = 0;
    this.step = function(){
    if(this.distance == 100){return;}
    let steps = randomRange(3,10);
    for(let i = 0; i < steps; i++){
        this.distance++;
        if(this.distance == 100){
            this.path += "Finished.Place=";
            break;}
        else if(steps-1 == i){this.path += this.name;}
        else{this.path += "."}}
    this.checkFinish();}
    this.checkFinish = function(){
        
        if(this.distance == 100){
            this.path += place;
            this.place = place;
            place += 1;
            addRunner(this.name);}}
}
let runnerList = [];
let finishRunners = [];
for (let i = 0; i < 10; i++) {runnerList.push(new Runner(`P${i+1}`));}
let randomRange = (min, max) => Math.floor(Math.random() * (max + 1 - min) + min);
let addRunner = winnerRunner => finishRunners[finishRunners.length] = winnerRunner;
let next = function(){
    console.clear();
    for (let i = 0; i < runnerList.length; i++) {
        runnerList[i].step();
        console.log(runnerList[i].path);
    }
    if(finishRunners.length == runnerList.length){finish()}}
let number = setInterval(next, 1000);
let finish = () => {
    clearInterval(number);
    console.log(finishRunners);}