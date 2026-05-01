import { useEffect, useState } from "react";
import "../styles/configurations.css";

const API_URL = import.meta.env.VITE_API_URL;

interface Usuario {
  cpf: string;
  telefone: string;
  nomeCompleto: string;
  email: string;
  cep: string;
  numero: string;
  complemento: string;
  rua: string;
  bairro: string;
  estado: string;
  cidade: string;
  senha: string;
}

export default function Configurations() {
  const [dados, setDados] = useState<Usuario>({
    cpf: "",
    telefone: "",
    nomeCompleto: "",
    email: "",
    cep: "",
    numero: "",
    complemento: "",
    rua: "",
    bairro: "",
    estado: "",
    cidade: "",
    senha: "",
  });

  const [senhaAtual, setSenhaAtual] = useState("");
  const [senhaNova, setSenhaNova] = useState("");
  const [mostrarSenhaAtual, setMostrarSenhaAtual] = useState(false);
  const [mostrarNovaSenha, setMostrarNovaSenha] = useState(false);
  const [activeSection, setActiveSection] = useState("dados-cadastrais");
  const [GetCnh, setCnh] = useState("");
  const [GetPlaca, setPlaca] = useState("");
  const [GetTipoVeiculo, setTipoVeiculo] = useState("");
  const [GetChavePix, setChavePix] = useState("");

  useEffect(() => {
    const id = sessionStorage.getItem("id");
    const tipo = sessionStorage.getItem("tipo");
    if (!id || !tipo) return;

    async function fetchUser() {
      try {
        const res = await fetch(`${API_URL}/api/${tipo}es/${id}`);
        if (!res.ok) return;

        const data = await res.json();

        setDados({
          cpf: data.usuario.cpf || "",
          telefone: data.usuario.telefone || "",
          nomeCompleto: data.usuario.nomeCompleto || "",
          email: data.usuario.email || "",
          cep: data.usuario.endereco.cep || "",
          numero: data.usuario.endereco.numero || "",
          complemento: data.usuario.endereco.complemento || "",
          rua: data.usuario.endereco.rua || "",
          bairro: data.usuario.endereco.bairro || "",
          estado: data.usuario.endereco.estado || "",
          cidade: data.usuario.endereco.cidade || "",
          senha: data.usuario.senha || "",
        });
        if(tipo === "comprador"){
          setChavePix(data.chavePix);
        }
        else{
          setCnh(data.cnh);
          setPlaca(data.placa);
          setTipoVeiculo(data.tipoVeiculo);
        }
      } catch (err) {
        console.error("Erro de conexão com o servidor:", err);
      }
    }

    fetchUser();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "cep" && value.replace("-", "").length >= 8) {
        fetch(`https://viacep.com.br/ws/${value.replace("-", "")}/json/`)
            .then(res => res.json())
            .then(address => {
                setDados(prev => ({
                    ...prev,
                    bairro: address.bairro || "",
                    rua: address.logradouro || "",
                    estado: address.uf || "",
                    cidade: address.localidade || "",
                    cep: value
                }));
            })
            .catch(err => console.error("Erro ao buscar CEP:", err));
    }
    setDados((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangeNew = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
      setter(value);
  };


  const handleSave = async () => {
    try {
      const id = sessionStorage.getItem("id");
      const tipo = sessionStorage.getItem("tipo");
      if (!id || !tipo) return;

      let payload: any = {
        usuario: {
          nomeCompleto: dados.nomeCompleto,
          cpf: dados.cpf,
          telefone: dados.telefone,
          email: dados.email,
          endereco: {
            cep: dados.cep,
            bairro: dados.bairro,
            rua: dados.rua,
            estado: dados.estado,
            cidade: dados.cidade,
            numero: dados.numero,
            complemento: dados.complemento,
          },
        },
      };

      payload.usuario.endereco.id = id;

      if (tipo === "comprador") {
        payload.chavePix = GetChavePix;
      } else {
        payload.cnh = GetCnh;
        payload.placa = GetPlaca;
        payload.tipoVeiculo = GetTipoVeiculo;
      }

      const res = await fetch(
        `${API_URL}/api/${tipo}es/${Number(id)}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        alert("Erro ao salvar as alterações. Tente novamente.");
        return;
      }

      alert("Dados atualizados com sucesso!");
    } catch (err) {
      console.error("Erro ao conectar ao servidor:", err);
    }
  };

  const handleSavePassword = async () => {
    try {
      const id = sessionStorage.getItem("id");
      if (!id) return;

      let payload: any = {
        novaSenha: senhaNova,
        senhaAtual: senhaAtual,
      }

      const res = await fetch(
        `${API_URL}/api/usuarios/${Number(id)}`,
        { 
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        alert("Erro ao alterar a senha. Tente novamente.");
        return;
      }

      alert("Senha atualizada com sucesso!");
      setDados((prev) => ({ ...prev, senha: senhaNova }));
      setSenhaAtual("");
      setSenhaNova("");
    } catch (error) {
      console.error("Erro ao conectar ao servidor:", error);
    }
  };

  const handleDeleteAccount = async () => {
    const id = sessionStorage.getItem("id");
    if (!id) return;

    const confirmDelete = window.confirm(
      "Tem certeza que deseja deletar sua conta? Esta ação não pode ser desfeita."
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `${API_URL}/api/usuarios/${Number(id)}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        const errorData = await res.json();
        alert(errorData.erro || "Ocorreu um erro ao deletar a conta.");
        return;
      }

      alert("Conta deletada com sucesso.");
      sessionStorage.clear();
      window.location.href = "/";
    } catch (err) {
      console.error("Erro ao conectar ao servidor:", err);
      alert("Erro de conexão ao tentar deletar a conta.");
    }
  };

  const tipo = sessionStorage.getItem("tipo");

  return (
    <main className="config-container-minha-area">
      <aside className="config-sidebar">
        <h3 className="config-titulo-menu">Minha Área</h3>
        <ul className="config-menu-list">
          <li className={`config-menu-item ${activeSection === "dados-cadastrais" ? "config-active" : ""}`} onClick={() => setActiveSection("dados-cadastrais")}>
            Dados Cadastrais
          </li>
          <li className={`config-menu-item ${activeSection === "alterar-senha" ? "config-active" : ""}`} onClick={() => setActiveSection("alterar-senha")}>
            Alterar Senha
          </li>
          <li className={`config-menu-item ${activeSection === "config-conta" ? "config-active" : ""}`} onClick={() => setActiveSection("config-conta")}>
            Configurações de conta
          </li>
        </ul>
      </aside>

      <section className="config-conteudo">
        <div className={`config-secao ${ activeSection !== "dados-cadastrais" ? "config-hidden" : ""}`}>
          <h3>Dados Cadastrais</h3>
          <form className="config-form-grid">
            <div className="config-campo config-w-33">
              <label>CPF</label>
              <input type="text" name="cpf" value={dados.cpf} disabled/>
            </div>
            <div className="config-campo config-w-33">
              <label>Telefone</label>
              <input type="text" name="telefone" value={dados.telefone} onChange={handleChange} disabled/>
            </div>
            <div className="config-campo config-w-100">
              <label>Nome Completo</label>
              <input type="text" name="nomeCompleto" value={dados.nomeCompleto} onChange={handleChange} size={40} min={10} />
            </div>
            <div className="config-campo config-w-100">
              <label>Email</label>
              <input type="email" name="email" value={dados.email} disabled />
            </div>
            <div className="config-campo config-w-33">
              <label>CEP</label>
              <input type="text" name="cep" value={dados.cep} onChange={handleChange} maxLength={9} minLength={8} pattern="^[0-9][0-9][0-9][0-9][0-9]-[0-9][0-9][0-9]"/>
            </div>
            <div className="config-campo config-w-20">
              <label>Número</label>
              <input type="text" name="numero" value={dados.numero} onChange={handleChange} minLength={1} maxLength={5}/>
            </div>
            <div className="config-campo config-w-20">
              <label>Complemento</label>
              <input type="text" name="complemento" value={dados.complemento} onChange={handleChange} maxLength={20}/>
            </div>
            <div className="config-campo config-w-50">
              <label>Rua</label>
              <input type="text" name="rua" value={dados.rua} onChange={handleChange} minLength={1} maxLength={40}/>
            </div>
            <div className="config-campo config-w-50">
              <label>Bairro</label>
              <input type="text" name="bairro" value={dados.bairro} onChange={handleChange} minLength={1} maxLength={20}/>
            </div>
            <div className="config-campo config-w-50">
              <label>Estado</label>
              <input type="text" name="estado" value={dados.estado} onChange={handleChange} minLength={1} maxLength={2}/>
            </div>
            <div className="config-campo config-w-50">
              <label>Cidade</label>
              <input type="text" name="cidade" value={dados.cidade} onChange={handleChange} minLength={1} maxLength={20}/>
            </div>
            {tipo === "comprador" ?
              <div className="config-campo config-w-50">
                <label>ChavePix</label>
                <input type="text" name="chavePix" value={GetChavePix} onChange={(e) => handleChangeNew(setChavePix, e.target.value)} minLength={1} maxLength={40}/>
              </div>
              : null
            }
            {tipo === "entregador" ?
              <div className="config-campo config-w-50">
                <label>Cnh</label>
                <input type="text" name="cnh" value={GetCnh} onChange={(e) => handleChangeNew(setCnh, e.target.value)} minLength={1} maxLength={10}/>
              </div>
              : null
            }
            {tipo === "entregador" ?
              <div className="config-campo config-w-50">
                <label>placa</label>
                <input type="text" name="placa" value={GetPlaca} onChange={(e) => handleChangeNew(setPlaca, e.target.value)} minLength={1} maxLength={10}/>
              </div>
              : null
            }
            {tipo === "entregador" ?
              <div className="config-campo config-w-50">
                <label>TipoVeiculo</label>
                <input type="text" name="tipoVeiculo" value={GetTipoVeiculo} onChange={(e) => handleChangeNew(setTipoVeiculo, e.target.value)}/>
              </div>
              : null
            }
          </form>
          <div className="config-acoes config-acoes-form">
            <button type="button" className="config-btn-primario" onClick={handleSave}>
              Salvar Dados
            </button>
          </div>
        </div>

        {/* Alterar Senha */}
        <div className={`config-secao ${activeSection !== "alterar-senha" ? "config-hidden" : ""}`}>
          <h3>Alterar Senha</h3>
          <form className="config-form-simples">
            <div className="config-campo">
              <label>Senha atual</label>
              <div className="config-input-icone">
                <input type={mostrarSenhaAtual ? "text" : "password"} value={senhaAtual} onChange={(e) => setSenhaAtual(e.target.value)}/>
                <button type="button" className="config-toggle-vis" aria-label={mostrarSenhaAtual ? "Ocultar senha" : "Mostrar senha"} onClick={() => setMostrarSenhaAtual((prev) => !prev)}>
                  <i className={`fa-solid ${mostrarSenhaAtual ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
            </div>

            <div className="config-campo">
              <label>Nova senha</label>
              <div className="config-input-icone">
                <input type={mostrarNovaSenha ? "text" : "password"} value={senhaNova} onChange={(e) => setSenhaNova(e.target.value)}/>
                <button type="button" className="config-toggle-vis" aria-label={mostrarNovaSenha ? "Ocultar senha" : "Mostrar senha"} onClick={() => setMostrarNovaSenha((prev) => !prev)}>
                  <i className={`fa-solid ${mostrarNovaSenha ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
            </div>
          </form>

          <div className="config-acoes config-acoes-form">
            <button type="button" className="config-btn-primario" onClick={handleSavePassword}>
              Alterar Senha
            </button>
          </div>
        </div>

        {/* Configurações de Conta */}
        <div className={`config-secao ${activeSection !== "config-conta" ? "config-hidden" : ""}`}>
          <h3>Configurações de conta</h3>
          <h4 className="config-subtitulo">Configurações</h4>
          <p className="config-descricao">Configurações gerais da conta</p>
          <hr />
          <form className="config-form-simples">
            <div className="config-campo">
              <label>Email da conta</label>
              <div className="config-input-icone">
                <input type="email" defaultValue={dados.email} readOnly disabled/>
              </div>
            </div>
          </form>
          <hr />
          <h4 className="config-danger config-subtitulo">Deletar conta</h4>
          <p className="config-descricao">
            Uma vez que a conta for deletada, não tem volta. Por favor, tenha certeza.
          </p>
          <div className="config-acoes config-acoes-form">
            <button type="button" className="config-btn-perigo" onClick={handleDeleteAccount}>
              Deletar Conta
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}