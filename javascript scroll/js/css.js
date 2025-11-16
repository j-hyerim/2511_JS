function styleCss(selector, styles){
    document.querySelectorAll(selector).forEach(el=>{
        for(const[key,value] of Object.entries(styles)) 
        el.style[key] = value;
    });
}

styleCss("html", {
    width:"100%",height:"100%",margin:"0px",padding:"0px",background:"#000"
});

styleCss("body",{
    width:"100%",height:"100%",margin:"0px",padding:"0px",
    background:"url(../img/bg1.png)",backgroundSize:"100%"
});

styleCss("#page",{
    display:"flex",width:"100%",height:"100%"
});

styleCss(".section",{
    height:"100%",position:"relative",display:"flex",padding:"0px 40px"
});

styleCss(".inner_div",{
    position:"relative",width:"50%",height:"100%",padding:"30px"
});

styleCss(".inner_div2",{
    position:"relative",width:"90vw",boxSizing:"border-box",height:"100%"
});

styleCss("p",{
    color:"#eee",fontSize:"3.5em"
});

styleCss("h2",{
    color:"#fff",fontSize:"4em",fontWeight:"bold"
});

styleCss("a",{
    textDecoration:"none",color:"#ccc"
});

styleCss(".text_div",{
    display:"flex",justfyContent:"center",alignItems:"center"
});

styleCss("article",{
    width:"500px",padding:"40px",boxShadow:"1px 1px 30px #626262",backdropFilter:"blur(10px)"
});

styleCss("article h2",{
    fontSize:"2em"
});

styleCss(".text_div p",{
    fontSize:"1.5em"
});

styleCss(".not_p",{
    color:"#fff",fontSize:"0.5em",fonotWeight:"400",lineHeight:"150%"
});

const style = document.createElement("style");

// URL
const sun = "1300px";
const sunImage = "url('./img/sun.jpg')";

const mer = "152px";
const merImage = "url('./img/mercury.jpg')"

const venus = "380px";
const venImage = "url('./img/venus.jpg')";

const ear ="400px";
const earImage ="url('./img/earth.jpg')";
const cloudImage = "url('./img/earth_clouds.jpg')";

const mars = "212px";
const marImage ="url('./img/mars.jpg')";

const jupiter ="1488px";
const jupImage ="url('./img/jupiter.jpg')";

const saturn= "900px";
const satImage="url('./img/saturn.jpg')";

const uranus =  "792px";
const uraImage ="url('./img/uranus.jpg')";

const neptune =  "744px";
const nepImage ="url('./img/neptune.jpg')";

// keyFrames
const keyFrames = `
    @keyframes planetsMove {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
    }
`;

style.textContent = `
    ${keyFrames}
    .earth::before {
        content: "";
        position: absolute;
        top: 0; left: 0;
        width: 100%; height: 100%;
        background: ${cloudImage};
        opacity: 0.3;
        animation: planetsMove 200s linear infinite;
        pointer-events: none;
    }
    `;
document.head.appendChild(style);


styleCss(".left_div", {
    margin: "0% auto", borderRadius: "50%", position: "relative",overflow: "hidden", backgroundSize: "auto 100%",boxShadow: "inset -10px -10px 100px rgba(0,0,0,0.9)"
});

styleCss(".center", {
    top: "50%", left: "0%", transform: "translate(0%,-50%) rotate(45deg)"    
});

// sun
styleCss(".sun", {
    width: sun, height: sun, top:"50%",transform: "translate(-55%,-50%) rotate(45deg)",backgroundImage: sunImage,animation: "planetsMove 300s linear infinite"
});

// mercury
styleCss(".mercury", {
    width: mer, height: mer,backgroundImage: merImage,animation: "planetsMove 100s linear infinite"
});

// venus
styleCss(".venus", {
    width: venus, height: venus,backgroundImage:venImage,animation: "planetsMove 100s linear infinite"
});

// earth
styleCss(".earth", {
    width: ear, height: ear,backgroundImage: earImage,backgroundSize: "200%",animation: "planetsMove 120s linear infinite",position: "relative" 
});

// mars
styleCss(".mars", {
    width: mars, height: mars,backgroundImage:marImage,animation: "planetsMove 100s linear infinite"
});

// jupiter
styleCss(".jupiter", {
    width: jupiter, height: jupiter,backgroundImage:jupImage,animation: "planetsMove 600s linear infinite",top: "50%", transform: "translate(0%,-50%) rotate(45deg)"
});

// asture
styleCss(".saturn", {
    width: saturn, height:saturn,backgroundImage:satImage,animation: "planetsMove 400s linear infinite"
});

// uranus
styleCss(".uranus", {
    width:uranus, height:uranus,backgroundImage:uraImage,animation: "planetsMove 100s linear infinite"
});

// neptune
styleCss(".neptune", {
    width:neptune, height:neptune,backgroundImage:nepImage,animation: "planetsMove 100s linear infinite"
});
