### 3.3.1 Processo 1 – Controle de usuário

_Este processo faz o controle de usuários da aplicação. Os usuários comuns são tanto compradores e vendedores dentro da aplicação e os entregadores tem um cadastro diferente. Dessa forma as pessoas que querem comprar, podem comprar ou vender com o mesmo cadastro_.

![Processo 1 Controle de usuario](./images/Cadastro_de_Usuarios.png "Modelo BPMN do Processo 1.")

#### Detalhamento das atividades

**Selecionar tipo de usuário**

![Tela de Seleção de Tipo de Cadastro](./images/tela-seleciona-tipo-cadastro.png)

| **Comandos**         |  **Destino**                               | **Tipo** |
| ---                  | ---                                        | ---               |
| Cadastrar            | Atividade de cadastro de usuário           |                   |
| Cadastrar            | Atividade de cadastro de entregador        |                   |

**Realizar login**

![Tela de Login](./images/tela-realizar-login.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| E-mail          | Caixa de Texto   | formato de e-mail |                |
| Senha           | Caixa de Texto   | mínimo de 8 caracteres |           |

| **Comandos**         |  **Destino**                    | **Tipo** |
| ---                  | ---                             | ---               |
| Continuar            | Atividade de usuario cadastrado |                   |
| Esqueci a senha      | Recuperação de senha            |                   |
| Registre-se          | Atividade de cadastro           |                   |

**Realizar cadastro de usuário comum**

![Tela de Cadastro usuario](./images/tela-realizar-cadastro-usuario.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Nome Completo   | Caixa de Texto   | Formato de e-mail |                |
| CPF             | Número           | mínimo de 11 caracteres |           |
| Telefone        | Caixa de Texto   | mínimo de 8 caracteres |           |
| Email           | Caixa de Texto   | mínimo de 8 caracteres |           |
| CEP             | Número           | mínimo de 8 caracteres |           |
| Bairro          | Caixa de Texto   | mínimo de 8 caracteres |           |
| Rua             | Caixa de Texto   | mínimo de 8 caracteres |           |
| Estado          | Caixa de Texto   | mínimo de 8 caracteres |           |
| Cidade          | Caixa de Texto   | mínimo de 8 caracteres |           |
| Número          | Número           | mínimo de 2 caracteres |           |
| Complemento     | Caixa de Texto   | mínimo de 8 caracteres |           |
| Chave Pix       | Caixa de Texto   | mínimo de 8 caraceres  |           |
| Senha           | Caixa de Texto   | mínimo de 8 caracteres |           |
| Confirmar Senha | Caixa de Texto   | mínimo de 8 caracteres |           |
| Concorda termos | Seleção única    | mínimo de 8 caracteres | false     |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| Criar Conta          | Visualizar conta do usuário    |                   |
| Entre aqui        | Atividade de login             |                   |


**Realizar cadastro de entregador** 

![Tela de cadastro entregador](./images/tela-realiza-cadastro-entregador.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Nome Completo   | Caixa de Texto   | Formato de e-mail |                |
| CPF             | Número           | mínimo de 11 caracteres |           |
| Telefone        | Caixa de Texto   | mínimo de 11 caracteres |           |
| Email           | Caixa de Texto   | mínimo de 8 caracteres |           |
| Tipo de veiculo | Caixa de Texto   | mínimo de 8 caracteres |           |
| CNH             | Número           | mínimo de 8 caracteres |           |
| Placa do veiculo| Caixa de texto   | mínimo de 8 caracteres |           |
| Senha           | Caixa de Texto   | mínimo de 8 caracteres |           |
| Confirmar senha | Caixa de Texto   | mínimo de 8 caracteres |           |
| Bairro          | Caixa de Texto   | mínimo de 15 caracteres |           |
| Rua             | Caixa de Texto   | mínimo de 20 |           |
| Estado          | Caixa de Texto   | mínimo de 20 caracteres |           |
| Cidade          | Caixa de Texto   | mínimo de 30 caracteres |           |
| Número          | Caixa de Texto   | mínimo de 5 caracteres |           |
| Complemento     | Caixa de Texto   | mínimo de 5 caracteres |           |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| Criar Conta          | Visualizar conta do usuário    |                   |
| Entre aqui           | Atividade de login             |                   |



**Visualizar conta do usuário comum logado** 

![Tela conta usuario](./images/tela-conta-usuario.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| CPF             | Caixa de Texto   | minimo de caracteres |                |
| Telefone        | Caixa de Texto   | mínimo de 11 caracteres |           |
| Nome Completo   | Caixa de Texto   | mínimo de 8 caracteres |           |
| Email           | Caixa de Texto   | Formato de e-mail |           |
| CEP             | Caixa de Texto   | mínimo de 11 caracteres |           |
| Bairro          | Caixa de Texto   | mínimo de 15 caracteres |           |
| Rua             | Caixa de Texto   | mínimo de 20 |           |
| Estado          | Caixa de Texto   | mínimo de 20 caracteres |           |
| Cidade          | Caixa de Texto   | mínimo de 30 caracteres |           |
| Número          | Caixa de Texto   | mínimo de 5 caracteres |           |
| Complemento     | Caixa de Texto   | mínimo de 5 caracteres |           |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                    | ---                            | ---               |
| Salvar Dados           | Fim do Processo 1              | default           |

![Tela chave pix](./images/chave-pix.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Chave pix       | Caixa de Texto   | mínimo de 10 caracteres |          |

| **Comandos**         |  **Destino**          | **Tipo** |
| ---                  | ---                   | ---               |
| Salvar Dados         | Fim do processo       |            |

**Excluir conta do usuário comum logado** 

![Tela de exclusão conta](./images/tela-exclusao-entregador.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Email da conta  | Caixa de Texto   | Obrigatório    |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| Deletar conta        | Fim do Processo    1           |            |

**Visualizar conta do entregador** 

![Tela conta entregador](./images/tela-conta-usuario.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| CPF             | Caixa de Texto   | minimo de caracteres |                |
| Telefone        | Caixa de Texto   | mínimo de 11 caracteres |           |
| Nome Completo   | Caixa de Texto   | mínimo de 8 caracteres |           |
| Email           | Caixa de Texto   | Formato de e-mail |           |
| CEP             | Caixa de Texto   | mínimo de 11 caracteres |           |
| Bairro          | Caixa de Texto   | mínimo de 15 caracteres |           |
| Rua             | Caixa de Texto   | mínimo de 20 |           |
| Estado          | Caixa de Texto   | mínimo de 20 caracteres |           |
| Cidade          | Caixa de Texto   | mínimo de 30 caracteres |           |
| Número          | Caixa de Texto   | mínimo de 5 caracteres |           |
| Complemento     | Caixa de Texto   | mínimo de 5 caracteres |           |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                    | ---                            | ---               |
| Salvar Dados           | Fim do Processo 1              | default           |


![Tela do entregador](./images/tela-area-entregador.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Tipo de veículo | Seleção única    |                   |                |
| CNH             | Caixa de Texto   | mínimo de 8 caracteres |           |
| Placa do veículo| Caixa de Texto   | mínimo de 8 caracteres |           |

| **Comandos**         |  **Destino**          | **Tipo** |
| ---                  | ---                   | ---               |
| Salvar Dados         | Fim do processo       |            |

**Excluir conta do entregador** 

![Tela de exclusão conta](./images/tela-exclusao-entregador.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Email da conta  | Caixa de texto   | Formato de e-mail    |                   |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| Deletar conta        | Fim do Processo 1              |            |
