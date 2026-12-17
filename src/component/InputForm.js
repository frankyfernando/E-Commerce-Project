import './InputForm.css';
function InputForm(props) {
    return(
        <div className="inputForm">
            <label htmlFor={props.label}>{props.label}</label>
            <div className="inputContainer">
                <p>{props.icon}</p>
                <input ref={props.grabInput} type={props.tipeInput} name={props.label} placeholder={props.placeholder}/>
            </div>
        </div>
    )
}
export default InputForm;
