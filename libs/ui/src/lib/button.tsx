type Button ={
  text:string,
  onClick: ()=>void
}
 

export const CustomButton = ({text,onClick}:Button)=>{
  return <button onClick={onClick} className="bg-red-600">{text}</button>
}