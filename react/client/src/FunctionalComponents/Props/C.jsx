import { useEffect } from "react";
function C(props) {
 let K = 1000;
 useEffect(() => {
   props.Value(K);
 }, []);
 return (
<div>
<h1>This is the C component</h1>
</div>
 );
}
export default C;