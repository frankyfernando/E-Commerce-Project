import InputForm from './InputForm.js';
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { LiaIdCard } from "react-icons/lia";
import './RegisterForm.css'
import { Link } from 'react-router-dom';
import { useRef } from 'react';

function Register(){
    const email = useRef(null);
    const regexEmail = /^[A-Za-z0-9]$/;
    const handleSubmit = (e) => {
        e.preventDefault();
        if(regexEmail.test(email.current.value)){
            alert("email udah benar")
        }else{
            alert(`email salah ${email.current.value}`)
        }
    }
    return(
        <form onSubmit={handleSubmit} className="registerForm">
            <h1>Daftar Akun</h1>
            <InputForm label={"Nama Lengkap"} icon={<LiaIdCard/>} tipeInput={"text"} placeholder={"Masukkan nama lengkap"}/>

            <InputForm grabInput={email} label={"Email Address"} icon={<MdOutlineEmail/>} tipeInput={"text"} placeholder={"you@example.com"}/>

            <InputForm label={"Password"} icon={<RiLockPasswordFill/>} tipeInput={"password"} placeholder={"Minimal 6 karakter"}/>

            <InputForm label={"Konfirmasi Password"} icon={<RiLockPasswordFill/>} tipeInput={"password"} placeholder={"Ulangi password"}/>

            <button className="RegisterBtn">Register</button>

            <div className="daftar">
                <p>
                    Sudah punya akun? <span><Link to="/login">Masuk di sini</Link></span>
                </p>
            </div>
        </form>
    )
}
export default Register;