import B from "./B";
function A() {
 let a = { age: 10 };
 return (
<>
<h1>This is A component</h1>
<h1>{a.age}</h1>
<B />
<B hello="hai" />
</>
 );
}
export default A;