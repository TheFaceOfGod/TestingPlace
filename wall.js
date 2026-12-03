class Wall{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = 0.01;
        this.obj = wall.cloneNode(true);
        this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z})
        scene.append(this.obj)
    }
}