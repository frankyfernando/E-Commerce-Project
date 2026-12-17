import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Form from './component/Form.js';
import LoginForm from './component/LoginForm';
import RegisterForm from './component/RegisterForm.js';
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Form/>}>
            <Route index element={<Navigate to="/login" replace/>}/>
            <Route path="login" element={<LoginForm/>}/>
            <Route path="register" element={<RegisterForm/>}/>
          </Route>
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;
