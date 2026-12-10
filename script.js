let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let wall, light, item;
let arrayofwalls = []
let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "x--yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "x---y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yyyyyy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-yyyyy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xxxxxxxxxxxxxxxxxxxxxxxx--xxxxxxxxxxxxxxxxxxxxxxxx",
];

let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  wall = document.getElementById("wall");
  light = document.getElementById("light");
  item = document.getElementById("item");
  for(let r = 0; r < maze.length; r++){

    let row = maze[r];
    let cols = row.split("");

    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Wall(c, 0, r)
      }
      else if(cols[c] == "y"){
        let WALL = new RandomWall(c, 0, r)
        arrayofwalls.push(WALL)
      }
      else if(cols[c] == "-"){
        new Light(c, 0, r)
        // new Item(c, 0, r)
      }
    }
  }
  loop();
})
function loop(){
  for(let i = 0; i < arrayofwalls.length; i++){
    let W = arrayofwalls[i];
    W.transparent();
  }
  window.requestAnimationFrame(loop);
}