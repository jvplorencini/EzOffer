### 3.3.3 Processo 3 – Compra e venda

_Esse processo descreve as atividades do processo de compra e venda de um produto no site._

![Exemplo de um Modelo BPMN do PROCESSO 3](images/processo3-Compra-e-Venda.png "Modelo BPMN do Processo 3.")


#### Detalhamento das atividades

**Buscar e filtrar produto**

![tela de encontrar produtos](./images/Home_Page_2.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Busca           | Caixa de texto            |                |                   |
| Imagem Produto  | Imagem           |                |                   |
| Nome Produto    | Nome            |                |                   |
| Preço produto   | Número           |                |                   |



| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Casa                 | Lista de produtos para casa    |                   |
| Animais              | Lista de produtos para animais |                   |
| Eletrônicos          | Lista de produtos eletrônicos  |                   |
| Roupas               | Lista de vestuário             |                   |
| Automoveis           | Lista de automovéis            |                   |
| Logar           | Tela de login            |                   |
| Cadastrar           | tela de cadastro            |                   |

**Tela visualizar detalhes do produto**

![tela do produto](./images/tela-produto.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Imagem produto  | Imagem           |                |                   |
| Nome do Produto  | Caixa de texto  |                |                   |
| Preço Original  | Número           |                |                   |
| Preço Final | Número           |                |                   |
| Desconto | Número           |                |                   |
| Nome do vendedor | Caixa de texto           |                |                   |
| Descrição | Caixa de texto           |                |                   |
| Especificação | Caixa de texto           |                |                   |
| Imagem do produto relacionado | Imagem           |                |                   |
| Nome do produto relacionado | Caixa de texto           |                |                   |
| Valor do produto relacionado | Caixa de texto           |                |                   |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Fale com o vendedor  | Enviar dúvidas                 |                   |
| Comprar              | Início do processo de compra   |                   |
| Card do produto relacionado              | Tela de detalhes daquele produto   |                   |


**Enviar dúvidas**

![tela de negociacao do produto escolhido](./images/tela-negociacao-nova.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Nome do usuário | Texto            |                |                   |
| Mensagem para envio        | Texto            |                |                   |
| Conversa        | Texto            |                |                   |
| Valor da oferta | Número            |                |                   |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Recusar              |                 |                   |
| Aceitar              | Popup de confirmar acordo           |                   |
| Fazer oferta         |                 |                   |
| Anexar imagem        |                 |                   |
| Enviar mensagem       |                 |                   |
| Fechar conversa       | Popup de encerrar conversa   |                   |



**Responder dúvidas**

![tela de negociacao do produto escolhido](./images/tela-negociacao-Encerrar-conversa.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Encerrar       | Encerrar processo        |                   |
| Cancelar       |                 |                   |



**Responder dúvidas**

![tela de negociacao do produto escolhido](./images/tela-negociacao-Aceitar-Oferta.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Aceitar       | Processo de pagamento        |                   |
| Cancelar       |                 |                   |




**Realizar pagamento**

![tela de pagamento do produto escolhido](./images/tela-pagamento-2.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| QR Code         | Imagem           |                |                   |
| Total           | Número           |                |                   |
| Nome de vendedor| Texto            |                |                   |
| Nome do produto | Texto            |                |                   |
| Preço original  | Número            |                |                   |
| Preço final     | Número            |                |                   |
| Chave pix       | Número            |                |                   |