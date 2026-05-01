import UserRegisterForm from "../components/userRegisterForm";

type Props = {
  tipo: string;
};

export default function RegisterUser({ tipo }: Props) {
  return (
    <main className='d-flex justify-content-center my-5'>
      {tipo === "comprador" ? 
      <UserRegisterForm 
      tipo="comprador"
      titulo="Negocie como ninguem"
      descricao="Junte-se a outros milhares de compradores e vendedores"
      />:
      <UserRegisterForm 
      tipo="entregador"
      titulo="Comece as suas entregas"
      descricao="Comece a entregar e ganhe uma renda extra"
      />}
    </main>
  );
}
