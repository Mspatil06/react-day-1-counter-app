import B from "./childtochild/B";
import C from "./childtochild/C";
function A() {
 let a = 10;
 function hii(k) {
   console.log("From C:", k);
 }
 return (
<div>
<h1>value in a is : {a}</h1>
<B Value={a} />
<C Value={hii} />
</div>
 );
}
export default A;
