### 3.3.4 Processo 4 – Entregas

_Esse processo representa as atividades relacionadas à entrega dos produtos vendidos na plataforma._

![Exemplo de um Modelo BPMN do PROCESSO 4](images/entregas.png "Modelo BPMN do Processo 4.")

#### Detalhamento das atividades

**Escolher entrega**

![atividae](images/tela-entregador.png)

| **Campo**             | **Tipo**         | **Restrições** | **Valor default** |
| ---                   | ---              | ---            | ---               |
| Número do Pedido      | Número           |                |                   |
| Nome do produto       | Texto            |                |                   |
| Endereço de coleta    | Texto            |                |           |
| Endereço de entrega   | Texto            |                |           |
| Peso                  | Número           |                |           |
| Tamanho               | Número           |                |           |
| Distância             | Número           |                |           |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| Peso                 |               |            |
| Distância            |                                |                   |
| Tamanho              |                  |                   |
| Escolher entrega     | Ir ao ponto de encontro |                   |


**Informar código do entregador**

![atividae](images/Inserir-codigo.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Nome do produto     |                                |                   |
| Código do produto | Número    |                |                   |
| Insira o código   | Número    |                |                   |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Confirmar            |                                |                   |



**Informar código de comprador**

![atividae](images/Inserir-codigo.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Nome do produto   | Caixa de texto           |                   |
| Código do produto | Número    |                |                   |
| Insira o código   | Número    |                |                   |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Confirmar            |                                |                   |
