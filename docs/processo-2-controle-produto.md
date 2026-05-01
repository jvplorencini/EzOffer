### 3.3.2 Processo 2 – Controle de produto

_Esse processo é o responsável pelo cadastro, exclusão, atualização e visualização dos produtos cadastrados._

![Processo 2 Controle de produto](images/Crud_produto.png "Modelo BPMN do Processo 2.")

#### Detalhamento das atividades

**Consultar produtos**

![tela de consultar produtos](./images/tela-consultar-produto.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Total de produtos      | Número           |     |                   |
| Entregas Pendentes     | Número           |     |                   |
| Retorno (Espd)      | Número           |     |                   |
| Imagem Produto | Imagem           |     |                   |
| Nome do produto      | Caixa de texto           |     |                   |
| Preço do produto  | Número           |     |                   |



| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| editar               | Inicio do processo de editar   |                   |
| deletar              | Início do proceso de deletar   |                   |
| adicionar            | Início do proceso de criar     |                   |

**Cadastrar produto**

![tela de cadastrar produtos](./images/tela-adicionar-produto.png)


| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Nome            | Caixa de Texto   | Minimo 8 caracteres    |                   |
| Preco           | Número           | Minimo 4 caracteres    |                   |
| Status          | Seleção única |                        | false             |
| Categoria       | Seleção única |                        | null              |
| Peso            | Número          |                        |                   |
| Altura          | Número           |                        |                   |
| Largura         | Número           |                        |                   |
| Espessura       | Número           |                        |                   |
| Imagem Produto  | Imagem           |                        |                   |
| Descricao       | Caixa de Texto   | Minimo 10 caracteres   |                   |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Cadastrar Produto    | Fim do processo                |             |

**Editar produtos**

![tela de editar produtos](./images/tela-deletar-produto.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Nome            | Caixa de Texto   | Minimo 8 caracteres    |                   |
| Preco           | Número           | Minimo 4 caracteres    |                   |
| Status          | Seleção única |                        | false             |
| Categoria       | Seleção única |                        | null              |
| Peso            | Número          |                        |                   |
| Altura          | Número           |                        |                   |
| Largura         | Número           |                        |                   |
| Espessura       | Número           |                        |                   |
| Imagem Produto  | Imagem           |                        |                   |
| Descricao       | Caixa de Texto   | Minimo 10 caracteres   |                   |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---         |
| Editar produto       | Fim do processo                |             |
| Deletar produto      | Fim do processo                |             |
| Lata de lixo      | Apagar foto                |             |