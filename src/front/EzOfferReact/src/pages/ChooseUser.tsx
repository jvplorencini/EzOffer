import CardChooseUser from '../components/CardChooseUser'

export default function chooseuser(){
    return(
        <main className='d-flex justify-content-center flex-wrap'>
            <CardChooseUser
                tipo='comprador'
                titulo='Criar conta como comprador e vendedor' 
                descricao='Junte-se a outros milhares de compradores e vendedores' 
                pagina='/registerBuyer' 
                texto='Cadastrar'
            />
            <CardChooseUser
                tipo='entregador'
                titulo='Criar conta como entregador' 
                descricao='Comece a entregar e ganhe uma renda extra' 
                pagina='/registerDeliveryMan' 
                texto='Cadastrar'
            />
        </main>
    )
}