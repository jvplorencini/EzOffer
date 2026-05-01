import { useRef, useState, useEffect } from 'react';
import '../styles/addproducts.css';
import { useNavigate } from 'react-router-dom';
import ButtonGreen from '../components/ButtonGreen';
import { useSearchParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

export default function EditProduct() {
    const [principalImage, setPrincipalImage] = useState<string | null>(null);
    const [galleryImages, setGalleryImages] = useState<(string | null)[]>([null, null, null, null]);
    const [principalFile, setPrincipalFile] = useState<File | null>(null);
    const [galleryFiles, setGalleryFiles] = useState<(File | null)[]>([null, null, null, null]);
    const [searchParams] = useSearchParams();
    
    const principalInputRef = useRef<HTMLInputElement | null>(null);
    const galleryInputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [estahAtivo, setEstahAtivo] = useState("true");
    const [categoria, setCategoria] = useState("");
    const [descricao, setDescricao] = useState("");
    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [largura, setLargura] = useState("");
    const [espessura, setEspessura] = useState("");

    // 🧩 Prefill product data
    useEffect(() => {
        const fetchProduto = async () => {
            try {
                const id = searchParams.get('id');
                if (!id) return;

                const res = await fetch(`${API_URL}/api/produtos/${Number(id)}`);
                if (!res.ok) throw new Error("Erro ao buscar produto");

                const data = await res.json();

                setNome(data.nome || "");
                setPreco(data.preco ? String(data.preco) : "");
                setEstahAtivo(data.estahAtivo ? "true" : "false");
                setCategoria(data.categoria || "");
                setDescricao(data.descricao || "");
                setPeso(data.peso ? String(data.peso) : "");
                setAltura(data.altura ? String(data.altura) : "");
                setLargura(data.largura ? String(data.largura) : "");
                setEspessura(data.espessura ? String(data.espessura) : "");

                // Carregar imagens
                const idProduto = data.id;
                if (idProduto) {
                    setPrincipalImage(`http://localhost:8080/uploads/${idProduto}_1.png?t=${new Date().getTime()}`);
                    setGalleryImages([
                        `http://localhost:8080/uploads/${idProduto}_2.png?t=${new Date().getTime()}`,
                        `http://localhost:8080/uploads/${idProduto}_3.png?t=${new Date().getTime()}`,
                        `http://localhost:8080/uploads/${idProduto}_4.png?t=${new Date().getTime()}`,
                        `http://localhost:8080/uploads/${idProduto}_5.png?t=${new Date().getTime()}`,
                    ]);
                }
            } catch (err) {
                console.error("❌ Erro ao carregar produto:", err);
            }
        };

        fetchProduto();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name === "inputNomeProduto") setNome(value);
        if (name === "inputPreco") setPreco(value);
        if (name === "inputStatus") setEstahAtivo(value);
        if (name === "inputCategoria") setCategoria(value);
        if (name === "inputDescricao") setDescricao(value);
        if (name === "inputPeso") setPeso(value);
        if (name === "inputAltura") setAltura(value);
        if (name === "inputLargura") setLargura(value);
        if (name === "inputEspessura") setEspessura(value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!nome || !preco || !categoria || !descricao) {
            alert("Por favor, preencha todos os campos obrigatórios.");
            return;
        }

        const produtoData = {
            nome,
            preco: parseFloat(preco),
            estahAtivo: estahAtivo === "true",
            categoria,
            descricao,
            peso: peso ? parseFloat(peso) : 0,
            altura: altura ? parseFloat(altura) : 0,
            largura: largura ? parseFloat(largura) : 0,
            espessura: espessura ? parseFloat(espessura) : 0
        };
        const id = searchParams.get('id');
        try {
            const response = await fetch(`${API_URL}/api/produtos/${Number(id)}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(produtoData),
            });

            if (response.ok) {
                alert('Produto editado com sucesso!');
                await uploadImages(Number(id));
                navigate("/products");
            } else {
                const errorData = await response.json();
                alert(`Erro ao editar produto: ${errorData.message || 'Verifique os dados e tente novamente.'}`);
            }
        } catch (error) {
            console.error("Erro ao editar produto:", error);
            alert("Não foi possível conectar ao servidor. Tente novamente mais tarde.");
        }
    };

    const uploadImages = async (produtoId: number) => {
        // Upload imagem principal se tiver arquivo novo
        if (principalFile) {
            await uploadSingleImage(principalFile, `${produtoId}_1.png`);
        }

        // Upload galeria se tiver arquivos novos
        for (let i = 0; i < galleryFiles.length; i++) {
            if (galleryFiles[i]) {
                await uploadSingleImage(galleryFiles[i]!, `${produtoId}_${i + 2}.png`);
            }
        }
    };

    const uploadSingleImage = async (file: File, filename: string) => {
        try {
            const uploadRes = await fetch(`http://localhost:8080/uploads/${filename}`, {
                method: 'PUT',
                body: file,
            });

            if (!uploadRes.ok) {
                console.error(`❌ Failed to upload ${filename}`);
            } else {
                console.log(`✅ Uploaded: ${filename}`);
            }
        } catch (err) {
            console.error("Upload error:", err);
        }
    };

    const handlePrincipalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                setPrincipalImage(reader.result as string);
                setPrincipalFile(file); // 🔥 SALVA O ARQUIVO NO ESTADO
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                const newImages = [...galleryImages];
                newImages[index] = reader.result as string;
                setGalleryImages(newImages);
                
                const newFiles = [...galleryFiles];
                newFiles[index] = file; // 🔥 SALVA O ARQUIVO NO ESTADO
                setGalleryFiles(newFiles);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDelete = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault(); // opcional - previne comportamento padrão
        const id = searchParams.get('id');
        
        const confirmar = window.confirm("Tem certeza que deseja excluir este produto?");
        if (!confirmar) return;

        try {
            const response = await fetch(`${API_URL}/api/produtos/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                // sucesso - redireciona ou atualiza a lista
                navigate('/products');
            }
        } catch (error) {
            console.error('Erro ao deletar:', error);
        }
    }

    const triggerGalleryInput = (index: number) => galleryInputRefs.current[index]?.click();

    return (
        <main>
            <div className="myproducts-container">
                <form className="d-flex justify-content-around row g-3" onSubmit={handleSubmit}>
                    <div className="col-md-7 d-flex flex-column">
                        <label className="upload-box text-center mb-3">
                            {principalImage ? (
                                <img src={principalImage} alt="Imagem principal" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                            ) : (
                                <i className="fa-solid fa-plus fa-2x"></i>
                            )}
                            <input
                                ref={principalInputRef}
                                type="file"
                                className="d-none"
                                accept="image/*"
                                onChange={handlePrincipalChange}
                            />
                        </label>

                        <div id="previewGallery" className="preview-gallery d-flex flex-wrap">
                            {galleryImages.map((img, i) => (
                                <div key={i} className="slot" onClick={() => triggerGalleryInput(i)}>
                                    {img ? (
                                        <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                                    ) : (
                                        <i className="fa-solid fa-plus fa-2x"></i>
                                    )}
                                    <input
                                        ref={el => { galleryInputRefs.current[i] = el; }}
                                        type="file"
                                        accept="image/*"
                                        className="d-none"
                                        onChange={(e) => handleGalleryChange(e, i)}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-md-5">
                        <div className="mb-3">
                            <label><p>Nome*</p></label>
                            <input type="text" name="inputNomeProduto" className="form-control" value={nome} onChange={handleChange} required />
                        </div>

                        <div className="mb-3">
                            <label><p>Preço (R$)*</p></label>
                            <input type="number" name="inputPreco" className="form-control" value={preco} onChange={handleChange} required />
                        </div>

                        <div className="row mb-3">
                            <div className="col-6">
                                <label><p>Status*</p></label>
                                <select id="inputStatus" name="inputStatus" className="form-select" value={estahAtivo} onChange={handleChange}>
                                    <option value="true">Ativo</option>
                                    <option value="false">Inativo</option>
                                </select>
                            </div>
                            <div className="col-6">
                                <label><p>Categoria*</p></label>
                                <select id="inputCategoria" name="inputCategoria" className="form-select" value={categoria} onChange={handleChange} required>
                                    <option value="">Selecione</option>
                                    <option value="ELETRONICO">Eletrônicos</option>
                                    <option value="MOVEIS">Móveis</option>
                                    <option value="ROUPAS">Roupas</option>
                                    <option value="OUTROS">Outros</option>
                                </select>
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-6">
                                <label><p>Peso (kg)</p></label>
                                <input type="number" name="inputPeso" className="form-control" value={peso} onChange={handleChange} step="0.01" />
                            </div>
                            <div className="col-6">
                                <label><p>Altura (m)</p></label>
                                <input type="number" name="inputAltura" className="form-control" value={altura} onChange={handleChange} step="0.01" />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-6">
                                <label><p>Largura (m)</p></label>
                                <input type="number" name="inputLargura" className="form-control" value={largura} onChange={handleChange} step="0.01" />
                            </div>
                            <div className="col-6">
                                <label><p>Espessura (m)</p></label>
                                <input type="number" name="inputEspessura" className="form-control" value={espessura} onChange={handleChange} step="0.01" />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label><p>Descrição*</p></label>
                            <textarea name="inputDescricao" id="inputDescricao" className="form-control" value={descricao} onChange={handleChange} required></textarea>
                        </div>

                        <div className="text-center mt-4">
                            <ButtonGreen texto="Editar Produto" type="submit" width="100%" />
                        </div>

                        <div className="d-flex flex-start text-center mt-4">
                            <button className='text-danger bg-dark border rounded' style={{width:"200px", fontSize:"20px"}} onClick={handleDelete}>Deletar Produto</button>
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
}