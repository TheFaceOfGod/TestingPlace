let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let wall;
let arrayofwalls = []
let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "x--yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "x---y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
];

let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  wall = document.getElementById("wall");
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