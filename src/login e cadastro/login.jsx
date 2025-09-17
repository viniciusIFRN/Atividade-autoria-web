import '/src/style.css';

    function Login() {
        const Entrar = async () => {
            const usuario = document.getElementById('usuario').value;
            const senha = document.getElementById('senha').value;
        }

        // Envia para o backend:
        resp = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario, senha })
        });

        return(
            <div id='campos' ref={camposRef}>
                <h1>Login</h1><br/>
                <input type='text' id='usuario' placeholder='digite seu usuario'></input><br/>
                <input type='password' id='senha' placeholder='digite sua senha'></input><br/>
                <button type='button' onClick={Entrar}>entrar</button>
            </div>
        )
    }
export default Login