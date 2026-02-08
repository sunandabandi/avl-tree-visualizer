class Node{
    constructor(v){
        this.value=v;
        this.left=null;
        this.right=null;
        this.height=1;
        this.x=0;
        this.y=0;
    }
}

let root=null;
let gapX=40;
let startX=500;

function h(n){ return n?n.height:0 }
function bal(n){ return n?h(n.left)-h(n.right):0 }

// ROTATIONS -------------------------------------------------

function rightRotate(y){
    document.getElementById("msg").innerText="LL Rotation";
    let x=y.left;
    let t=x.right;

    x.right=y;
    y.left=t;

    y.height=Math.max(h(y.left),h(y.right))+1;
    x.height=Math.max(h(x.left),h(x.right))+1;

    return x;
}

function leftRotate(x){
    document.getElementById("msg").innerText="RR Rotation";
    let y=x.right;
    let t=y.left;

    y.left=x;
    x.right=t;

    x.height=Math.max(h(x.left),h(x.right))+1;
    y.height=Math.max(h(y.left),h(y.right))+1;

    return y;
}

// INSERT ----------------------------------------------------

function insert(n,v){
    if(!n) return new Node(v);

    if(v<n.value)
        n.left=insert(n.left,v);
    else if(v>n.value)
        n.right=insert(n.right,v);
    else return n;

    n.height=1+Math.max(h(n.left),h(n.right));

    let b=bal(n);

    // LL
    if(b>1 && v<n.left.value)
        return rightRotate(n);

    // RR
    if(b<-1 && v>n.right.value)
        return leftRotate(n);

    // LR
    if(b>1 && v>n.left.value){
        n.left=leftRotate(n.left);
        return rightRotate(n);
    }

    // RL
    if(b<-1 && v<n.right.value){
        n.right=rightRotate(n.right);
        return leftRotate(n);
    }

    document.getElementById("msg").innerText="Inserted "+v;
    return n;
}

// POSITION CALCULATION --------------------------------------

function setPos(node,depth,x){
    if(!node) return;

    node.x=x;
    node.y=depth*80+40;

    let off=gapX*(3-depth);

    setPos(node.left,depth+1,x-off);
    setPos(node.right,depth+1,x+off);
}

// DRAW TREE -------------------------------------------------

function draw(){
    let box=document.getElementById("tree");
    let svg=document.getElementById("lines");

    box.innerHTML="";
    svg.innerHTML="";

    if(!root) return;

    setPos(root,0,startX);

    render(root,box,svg);
}

function render(n,box,svg){
    if(!n) return;

    let d=document.createElement("div");
    d.className="node";
    d.style.left=n.x+"px";
    d.style.top=n.y+"px";
    d.innerText=n.value;

    box.appendChild(d);

    if(n.left)
        line(svg,n.x,n.y,n.left.x,n.left.y);

    if(n.right)
        line(svg,n.x,n.y,n.right.x,n.right.y);

    render(n.left,box,svg);
    render(n.right,box,svg);
}

function line(svg,x1,y1,x2,y2){
    let l=document.createElementNS(
        "http://www.w3.org/2000/svg","line");

    l.setAttribute("x1",x1+19);
    l.setAttribute("y1",y1+19);
    l.setAttribute("x2",x2+19);
    l.setAttribute("y2",y2+19);

    l.setAttribute("stroke","#7e57c2");
    l.setAttribute("stroke-width","2");

    svg.appendChild(l);
}

// UI --------------------------------------------------------

function insertValue(){
    let v=document.getElementById("num").value;
    if(v===""){ alert("enter number"); return }

    root=insert(root,parseInt(v));
    document.getElementById("num").value="";
    draw();
}

function clearTree(){
    root=null;
    draw();
    document.getElementById("msg").innerText="Tree Cleared";
}
