import React, { useState } from "react";
import IconUser from "./IconUser";
import InputForm from "./inputForm";
import ButtonGreen from "./ButtonGreen";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

type Props = {
    tipo: string;
    titulo: string;
    descricao: string;
};

type EnderecoForm = {
    bairro: string;
    rua: string;
    cidade: string;
    estado: string;
    cep: string;
    numero: string;
    complemento: string;
};

type FormState = {
    nomeCompleto: string;
    email: string;
    senha: string;
    senhaConfirm?: string;
    telefone: string;
    cpf: string;
    endereco: EnderecoForm;
    tipoVeiculo?: string;
    cnh?: string;
    placa?: string;
    chavePix?: string;
};

export default function UserRegisterForm({ tipo, titulo, descricao }: Props) {
    const [form, setForm] = useState<FormState>({
        nomeCompleto: "",
        email: "",
        senha: "",
        senhaConfirm: "",
        telefone: "",
        cpf: "",
        endereco: {
            bairro: "",
            rua: "",
            cidade: "",
            estado: "",
            cep: "",
            numero: "",
            complemento: ""
        },
        tipoVeiculo: "BICICLETA",
        cnh: "",
        placa: "",
        chavePix: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        const enderecoFields = ["bairro","rua","cidade","estado","cep","numero","complemento"];
        if (enderecoFields.includes(name)) {
            setForm(prev => ({
                ...prev,
                endereco: {
                    ...prev.endereco,
                    [name]: value
                }
            }));

            if (name === "cep" && value.replace("-", "").length >= 8) {
                fetch(`https://viacep.com.br/ws/${value.replace("-", "")}/json/`)
                    .then(res => res.json())
                    .then(address => {
                        setForm(prev => ({
                            ...prev,
                            endereco: {
                                ...prev.endereco,
                                bairro: address.bairro || "",
                                rua: address.logradouro || "",
                                estado: address.uf || "",
                                cidade: address.localidade || "",
                                cep: value
                            }
                        }));
                    })
                    .catch(err => console.error("Erro ao buscar CEP:", err));
            }
        } else {
            setForm(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if(form.senha === form.senhaConfirm){
            const payload = { ...form };

            delete payload.senhaConfirm;

            if (tipo === "entregador") {
                delete payload.chavePix;
            }

            if (tipo === "comprador") {
                delete payload.tipoVeiculo;
                delete payload.cnh;
                delete payload.placa;
            }

            fetch(`${API_URL}/api/${tipo}es`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            })
            .then(async res => {
                const data = await res.json();

                if (res.status === 409) {
                    alert(data.erro);
                    throw new Error(data.erro);
                }

                if (!res.ok) {
                    throw new Error(data.erro || "Erro desconhecido no servidor.");
                }

                return data;
            })
            .then(data => {
                console.log("Cadastro realizado com sucesso:", data);
                window.location.href = '/login'
            })
            .catch(err => {
                console.error("Erro:", err.message);
            });

        }
        else{
            alert("Senha diferente da confirmação");
        }

    };

    return (
        <form
            style={{ width: "600px" }}
            className="d-flex flex-column bg-branco rounded border p-5"
            onSubmit={handleSubmit}
        >
            <div className="d-flex flex-column align-items-center">
                <IconUser tipo={tipo} />
                <h2 className="mt-3">{titulo}</h2>
                <p className="mb-5">{descricao}</p>
            </div>

            <InputForm label="Nome Completo" name="nomeCompleto" value={form.nomeCompleto} onChange={handleChange} size={40} min={10} required/>
            <div className="d-flex justify-content-between">
                <div style={{ width: "45%" }}>
                    <InputForm label="CPF" name="cpf" value={form.cpf} onChange={handleChange} placeholder="111.222.333-44" size={14} min={14} mask="^[0-9][0-9][0-9].[0-9][0-9][0-9].[0-9][0-9][0-9]-[0-9][0-9]" required/>
                </div>
                <div style={{ width: "45%" }}>
                    <InputForm label="Telefone" name="telefone" value={form.telefone} onChange={handleChange} placeholder="(00)00000-0000" size={14} min={14} mask="^\([0-9][0-9]\)[0-9][0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9]" required/>
                </div>
            </div>
            <InputForm label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="joao@email.com" required/>

            <div className="d-flex justify-content-between">
                <div style={{ width: "45%" }}>
                    <InputForm label="CEP" name="cep" value={form.endereco.cep} onChange={handleChange} placeholder="00000-000" size={9} min={8} mask="^[0-9][0-9][0-9][0-9][0-9]-[0-9][0-9][0-9]" required/>
                </div>
                <div style={{ width: "45%" }}>
                    <InputForm label="Bairro" name="bairro" value={form.endereco.bairro} onChange={handleChange} size={20} min={5} required/>
                </div>
            </div>

            <InputForm label="Rua" name="rua" value={form.endereco.rua} onChange={handleChange} size={40} min={10} required/>

            <div className="d-flex justify-content-between">
                <div style={{ width: "45%" }}>
                    <InputForm label="Estado" name="estado" value={form.endereco.estado} onChange={handleChange} size={2} min={2} required/>
                </div>
                <div style={{ width: "45%" }}>
                    <InputForm label="Cidade" name="cidade" value={form.endereco.cidade} onChange={handleChange} size={20} min={5} required/>
                </div>
            </div>

            <div className="d-flex justify-content-between">
                <div style={{ width: "45%" }}>
                    <InputForm label="Número" name="numero" value={form.endereco.numero} onChange={handleChange} size={5} min={1} required/>
                </div>
                <div style={{ width: "45%" }}>
                    <InputForm label="Complemento" name="complemento" value={form.endereco.complemento} onChange={handleChange} size={20} required/>
                </div>
            </div>

            {tipo === "entregador" && (
                <>
                    <label className="fs-5 text" htmlFor="tipoVeiculo">Tipo de veículo</label>
                    <select
                        id="tipoVeiculo"
                        name="tipoVeiculo"
                        value={form.tipoVeiculo || ""}
                        onChange={(e) =>
                            setForm({ ...form, tipoVeiculo: e.target.value as "BICICLETA" | "MOTO" | "CARRO" })
                        }
                        className="border secondary rounded fs-5 text text-secondary py-1 mb-3 bg-branco"
                        required
                    >
                        <option value="BICICLETA">Bicicleta</option>
                        <option value="MOTO">Moto</option>
                        <option value="CARRO">Carro</option>
                    </select>

                    <div className="d-flex justify-content-between">
                        <div style={{ width: "45%" }}>
                            <InputForm label="CNH" name="cnh" value={form.cnh || ""} onChange={handleChange} min={1} size={10} required />
                        </div>
                        <div style={{ width: "45%" }}>
                            <InputForm label="Placa do veículo" name="placa" value={form.placa || ""} onChange={handleChange} min={1} size={10} required />
                        </div>
                    </div>
                </>
            )}

            {tipo === "comprador" && (
                <>
                    <InputForm label="Chave PIX" name="chavePix" value={form.chavePix || ""} onChange={handleChange} min={1} size={40} required/>
                </>
            )}

            <div className="d-flex justify-content-between">
                <div style={{ width: "45%" }}>
                    <InputForm label="Senha" name="senha" type="password" value={form.senha} onChange={handleChange} required/>
                </div>
                <div style={{ width: "45%" }}>
                    <InputForm label="Confirme sua senha" name="senhaConfirm" type="password" value={form.senhaConfirm || ""} onChange={handleChange} required/>
                </div>
            </div>

            <div className="d-flex mb-5">
                <label className="me-3" htmlFor="termos">
                    Eu concordo com os Termos de Serviço e Privacidade
                </label>
                <input type="checkbox" name="termos" id="termos" required/>
            </div>

            <ButtonGreen texto="Criar conta" type="submit" width="100%" />
            <p className="mt-3 text-center">
                Já tem uma conta? <Link to="/login">Entre aqui</Link>
            </p>
        </form>
    );
}
