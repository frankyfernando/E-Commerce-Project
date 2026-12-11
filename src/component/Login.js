import { CiSearch } from "react-icons/ci";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import shopImages from '../asset/images/shop.jpeg';
import "./Login.css"
function Login(){
    return(
        <div className="LoginPage">
            <img src={shopImages} alt="shopping"/>
            <form className="formLogin">
                <h1>Masuk ke Akun Anda</h1>
                <div className="emailForm">
                    <label htmlFor="email">Email Adress</label>
                    <div className="emailLabel">
                        <p><CiSearch/></p>
                        <input type="text" name="email" id="emailAddress" placeholder="you@example.com"/>
                    </div>
                </div>
                <div className="passwordForm">
                    <label htmlFor="password">Password</label>
                    <div className="passwordLabel">
                        <p><RiLockPasswordFill/></p>
                        <input type="password" name="password" id="password" placeholder="Password"/>
                    </div>
                </div>
                <div className="passwordContainer">
                    <div className="showPassword">
                        <input type="checkbox" name="show" id="show-password" />
                        <p>Show Password</p>
                    </div>
                    <p className="lupaPassword">Lupa Password?</p>
                </div>
                <button className="LoginBtn">Login</button>
                <div className="other-method">
                    <p>atau masuk dengan</p>
                    <div className="buttonMethod">
                        <button><FcGoogle size="25px"/></button>
                        <button><FaApple size="25px"/></button>
                    </div>
                </div>
                <div className="daftar">
                    <p>Belum punya akun? <span>Daftar sekarang</span></p>
                </div>
            </form>
        </div>
    )
}

export default Login;
