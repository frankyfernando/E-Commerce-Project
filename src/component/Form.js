import { Outlet } from 'react-router-dom';
import shopImages from '../asset/images/shop.jpeg';
import "./Form.css";
function Login(props){
    return(
        <div className="LoginPage">
            <img src={shopImages} alt="shopping"/>
            <Outlet/>
        </div>
    )
}

export default Login;
