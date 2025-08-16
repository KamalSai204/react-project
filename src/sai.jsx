import App from './App';
import {useState} from 'react';
import './sai.css';
import Btn from './btn';
import Confetti from 'react-confetti';
function Sai(){
  const [luckyperson,setluckyperson] =useState("");
  const [config,setconfig]=useState(false);
  const [loading,setloading]=useState(false);
  const nam=[{name:"sia",city:"hyseras"},{name:"sgia",city:"hyseras"},{name:"shia",city:"hyseras"},{name:"stia",city:"hyseras"},{name:"siaj",city:"hyseras"},{name:"siak",city:"hyseras"},{name:"siha",city:"hyseras"},{name:"siya",city:"hyseras"},{name:"sija",city:"hyseras"},{name:"sija",city:"hyseras"},{name:"sija",city:"hyseras"}];
  function Get(){
  const sai=nam.map(function(value){
    return <App name={value.name} city={value.city} />;
  });
   return sai;
}
Get();
  function Button(){
    setloading(true);
    const hello=Math.floor(Math.random()*nam.length);
    const person=nam[hello];
    const lucky= `${person.name} from ${person.city}`;
    setTimeout(()=>{setluckyperson(lucky); setloading(false); setconfig(true);},5000)
  }
  const style={backgroundColor:"var(--primary-color)",textAlign:"center"}
    return(
      <div>
       {config && <Confetti />}
        <h1 style={style}>Hello all i am ur Trainer</h1>
        <div class="a">
        <h2>About</h2>
        <p>Here u can see all our names in this below list which we are given check it ones.</p>
        <div class="sai">
          {Get()}
        </div>
        </div>
        <div class="g">
        {loading && <h3>Loading...</h3> }
        <h2>{luckyperson}</h2>
        <Btn text="Lucky Draw" onclick={Button} />
        </div>
      </div>
    );
}
export default Sai;
