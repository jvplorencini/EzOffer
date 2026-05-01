import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import IconUser from "../components/IconUser";
import InputForm from "../components/inputForm";
import ButtonGreen from "../components/ButtonGreen";

const API_URL = import.meta.env.VITE_API_URL;

export default function Login() {
    const { setUser } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name === "email") setEmail(value);
        if (name === "senha") setSenha(value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await fetch(`${API_URL}/api/usuarios?email=${email}&senha=${senha}`);

            const data = await res.json();

            if (res.status === 404) {
                alert("Usuário não encontrado.");
                return;
            }

            if (res.status === 401) {
                alert("Senha incorreta.");
                return;
            }

            if (!res.ok) {
                alert("Erro inesperado no servidor.");
                return;
            }

            alert("Login realizado com sucesso!");

            sessionStorage.setItem("id", data.id);
            sessionStorage.setItem("tipo", data.tipo);

            setUser({ id: data.id, tipo: data.tipo });

            navigate("/");
        } catch (err) {
            console.error("Erro:", err);
            alert("Erro de conexão com o servidor.");
        }
    };

    return (
        <main className="d-flex justify-content-center align-items-center my-5">
            <form
                style={{ width: "600px" }}
                className="d-flex flex-column bg-branco rounded border p-5"
                onSubmit={handleSubmit}
            >
                <div className="d-flex flex-column align-items-center">
                    <IconUser tipo="comprador" />
                    <h2 className="mt-3">Acesse sua conta</h2>
                    <p className="mb-4">Entre em sua conta ou crie uma nova</p>

                    <div style={{ width: "80%" }}>
                        <InputForm
                            label="E-mail"
                            name="email"
                            value={email}
                            onChange={handleChange}
                            type="email"
                            required
                        />
                    </div>

                    <div className="mb-3" style={{ width: "80%" }}>
                        <InputForm
                            label="Senha"
                            name="senha"
                            value={senha}
                            onChange={handleChange}
                            type="password"
                            required
                        />
                    </div>
                </div>

                <ButtonGreen texto="Entrar" type="submit" width="100%" />

                <p className="mt-3 text-center">
                    Não tem uma conta? <Link to="/chooseuser">Registre-se</Link>
                </p>
            </form>
        </main>
    );
}
