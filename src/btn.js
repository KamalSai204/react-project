import './btn.css';
function Btn({text,onclick}){
    return(
        <div>
        <button class="e" onClick={onclick}>{text}</button>
        </div>
    );
}
export default Btn;