import { useEffect, useState } from "react";
import "./CSS/States.css";
import United from "./United";
import { IoIosClose } from "react-icons/io";
import usa from "../assets/usa.png";

const States = ({flag}) => {
  const [holdall, setHoldAll] = useState(0);
const [Handler, setHandler] = useState(false)
  const change = (numb) => {
  setHoldAll(numb)
}

const Handle = () =>{
  setHandler(!Handler)
}

useEffect(() =>{
  Handle()
}, [])


  return (
    <>
      {
        Handler && (
<article className="GeneralStates">
          <IoIosClose onClick={Handle} className="x" />
          <article className="GeneralStates1">
            <h1>Where are we delivering?</h1>
            <p>Select the location you're ordering to</p>
          </article>
          <article className="GeneralStates2">
           {flag.map((flag, index) =>{
            return  flag.index === flag[index] ?(
<United Image={flag.flag} para={flag.name} />
            ) : null;
          })}
            
          </article>
        </article>

        )
      }
    
    </>
  );
};

export default States;
