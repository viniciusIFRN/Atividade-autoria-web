import { useRef } from 'react';
import '/src/login e cadastro/style.css';
import { useNavigate } from 'react-router-dom';

    function Login() {
        const camposRef = useRef(null);
        const navigate = useNavigate();
        const Entrar = async () => {
            const usuario = document.getElementById('usuario').value;
            const senha = document.getElementById('senha').value;
        }
        const Cadastro = () => {
            navigate('/cadastro')
        }


        

        return(
            <div id='campos' ref={camposRef}>
                <h1>Login</h1><br/>
                <div id='componentes'>
                    <input type='text' id='usuario' placeholder='digite seu usuario'></input><br/>
                    <input type='password' id='senha' placeholder='digite sua senha'></input><br/>
                    <button type='button' onClick={Entrar}>entrar</button>
                    <button type='button' onClick={Cadastro}>cadastrar</button>
                </div>
                
            </div>
        )
    }
export default Login