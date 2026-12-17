import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import InputForm from "./InputForm";
import './LoginForm.css'
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { loginGoogle, observeAuth } from "../firebase/auth";
function LoginForm() {
  const [user, setUser] = useState(null);
  const showCheckBox = useRef(null);
  const inputPassword = useRef(null);
  const showPassword = () => {
    if(showCheckBox.current.checked){
      inputPassword.current.type = "text";
    } else{
      inputPassword.current.type = "password";
    }
  }
  useEffect(() => {
    const unsubscribe = observeAuth((user) => {
      setUser(user);
    })
    return () => unsubscribe();
  }, [])

  return(
    <form className="formLogin">
      <h1>Masuk ke Akun Anda</h1>
      <InputForm
        placeholder={"you@example.com"}
        label={"Email Address"}
        icon={<MdOutlineEmail />}
        tipeInput={"text"}
      />

      <InputForm
        grabInput={inputPassword}
        placeholder={"Masukkan Password"}
        label={"Password"}
        icon={<RiLockPasswordFill />}
        tipeInput={"password"}
      />

      <div className="passwordContainer">
        <div className="showPassword">
          <input onClick={showPassword} ref={showCheckBox} type="checkbox" name="show" id="show-password" />
          <p>Show Password</p>
        </div>
        <p className="lupaPassword">Lupa Password?</p>
      </div>
      <button className="LoginBtn">Login</button>
      <div className="other-method">
        <p>atau masuk dengan</p>
        <div className="buttonMethod">
          <button type="button" onClick={loginGoogle}>
            <FcGoogle size="25px" />
          </button>
          <button>
            <FaApple size="25px" />
          </button>
        </div>
      </div>
      <div className="daftar">
        <p>
          Belum punya akun? <span><Link to="/register">Daftar sekarang</Link></span>
        </p>
      </div>
    </form>
  );
}
export default LoginForm;
