# EzOffer


**André Kirst Lages, ak1lages@gmail.com**

**Bruno Henrique Figueiredo Pimenta, brunohenfp@gmail.com**

**Filipe José Braga Dias, filipejosebragadias@gmail.com**

**João Vitor Porto Lorencini, jvplorencini@gmail.com**

**Lucca Maximo Duarte, luccamaximoduarte@gmail.com**

---

Professores:

**Prof. Eveline Alonso Veloso**

**Prof. Juliana Amaral Baroni De Carvalho**

---

_Curso de Engenharia de Software_

_Instituto de Informática e Ciências Exatas – Pontifícia Universidade Católica de Minas Gerais (PUC MINAS), Belo Horizonte – MG – Brasil_

---

O EzOffer é uma plataforma de e-commerce desenvolvida por um grupo de cinco alunos, com o objetivo de conectar vendedores e compradores de itens usados, além de entregadores independentes. A comercialização de produtos de segunda mão tem apresentado um crescimento constante desde o fim da pandemia, impulsionada por diversos fatores, como o aumento da inflação e a mudança nos hábitos de consumo, que priorizam a sustentabilidade, especialmente entre a geração de jovens adultos.[[1.1]](#ref1)[[1.2]](#ref2)[[1.6]](#ref6)

Além do crescimento do e-commerce, o Brasil também experimentou um aumento no número de entregadores independentes. A entrega, é uma etapa crucial no processo de e-commerce e desempenha um papel fundamental na satisfação do cliente. No entanto, nem sempre o processo de entrega atende às expectativas, especialmente devido à crescente automação no atendimento e à falta de transparência nas informações sobre o processo de envio. Isso pode gerar frustração nos clientes e até mesmo levá-los a abandonar uma marca.[[1.3]](#ref3)

Pensando em todas essas questões, o EzOffer surge como uma solução inovadora para agilizar a compra e venda de itens usados. Nossa plataforma permite que todos os envolvidos no processo, sejam vendedores, compradores ou entregadores, se comuniquem diretamente, promovendo negociações mais humanas, transparentes e eficientes.


---


## 1. Introdução

Este documento apresenta os primeiros passos do planejamento de uma aplicação de e-commerce, que conectará pessoas interessadas na compra, venda e de produtos usados. Também será feita a conexão com pessoas disponíveis para realizar a entrega dos produtos vendidos. A solução proposta, será um software que realizará a conexão entre vendedores, compradores de itens usados e permitirá que pessoas que realizam entregas sejam participantes do processo. Com essa plataforma, os usuários poderão cadastrar produtos usados para a venda ou comprar itens usados buscando através de um filtro do site os itens cadastrados por outros usuários. As entregas dos produtos, serão realizadas por entregadores que também serão usuários que se cadastrarão na plataforma.

### 1.1 Contextualização

O trabalho se insere no comércio online de produtos usados. O consumo de produtos de segunda mão vem crescendo cada vez mais no Brasil e no mundo. De acordo com o site ecommerce brasil, cerca de 53% dos consumidores compraram ou venderam produtos usados pela internet buscando economizar dinheiro.
[[1.1]](#ref1)

O crescimento do mercado de produtos de segunda mão, onde consumidores vendem diretamente para outros consumidores é um mercado com grande potencial de crescimento. De acordo com dados da ThredUp, uma das maiores plataformas de revenda de roupas e calçados usados, o mercado mundial de segunda mão deve atingir 350 bilhões de doláres até 2027. 
[[1.2]](#ref2)

Esse crescimento demonstra uma rápida mudança nos hábitos de consumo, onde os consumidores buscam economizar dinheiro, mas também buscam um consumo mais sustentavel. A geração mais nova tem tido uma participação cada vez maior nessa onda de consumo responsável. Ter uma aplicação que converse com todos os tipos de gerações parece ser algo ainda não explorado nessa indústria.

O potencial de crescimento é tão grande que a empresa Jadlog lançou uma plataforma própria de envios, onde os proprios usuários realizam todo o processo de envio eletronicamente e despacham as encomendas nos pontos das franquias. [[1.4]](#ref4)

A aplicação a ser desenvolvida é uma plataforma inserida no contexto de e-commerce do tipo C2C (consumer to consumer). O processo de compra e venda acontecerá na plataforma entre usuários, tendo como diferencial a disponibilidade de entregadores vinculados, que poderão se candidatar para realizar as entregas. Essa aplicação fornecerá aos participantes uma conexão mais direta e humanizada pois fornecerá um espaço onde compradores e entregadores poderão combinar as entregas e evitar possíveis problemas que limitam as ações do usuário, como é o caso do suporte robotizado.

### 1.2 Problema

A experiência negativa no processo de compra e venda, pode ser um problema que afeta tanto as empresas quanto os consumidores. Em uma pesquisa da Octadesk em parceria com a opinion box, cerca de 28% dos consumidores abandonaram uma marca por causa de atrasos na entrega, 27% por problemas de qualidade no serviço ou produto. Além disso, outras questões como falta de suporte (15%), tempo de espera para a resolução de problemas (15%) e ausencia de comunicação
(11%) são problemas que podem afetar negativamente uma marca.
[[1.3]](#ref3)

### 1.3 Objetivo geral

Desenvolver uma plataforma de compra e venda de produtos usados que fornecerá a todos os participantes de uma plataforma de vendas C2C um ecossistema que trará mais conforto e confiança no processo de compra e entrega de suas mercadorias. O comércio consciente tem se tornado cada vez mais presente nos hábitos de consumo das pessoas de forma geral. Com isso, plataformas voltadas à venda de itens de segunda mão têm crescido, impulsionadas por usuários que buscam adquirir produtos que ainda possuem valor e utilidade. No entanto, algumas dessas plataformas enfrentam problemas relacionados à entrega e ao suporte. Ao aproximar compradores e vendedores dos processos de compra, venda e entrega, é possível facilitar a resolução de problemas e aumentar a fidelização dos usuários à plataforma.

#### 1.3.1 Objetivos específicos

O desenvolvimento do trabalho terá como foco principal:

1. Criar e observar o processo de compra e venda de mercadorias por pessoas físicas.

2. Estabelecer uma proximidade entre compradores e entregadores.

3. Observar as falhas nas plataformas de vendas C2C (como problemas com cancelamentos, entregas, mau atendimento e atrasos) e propor melhorias.

4. Fornecer um meio de comunicação seguro para todas as pessoas envolvidas no processo de compra e entregas.

### 1.4 Justificativas

Com o crescimento da inflação e o encarecimento de produtos de diversos setores, é evidente que o comercio de produtos de segunda mão continuará tendo um crescimento positivo nos próximos anos. Algumas plataformas como olx, enjoei e mercado livre ainda dispõe de algumas falhas no processo de compra e entrega. [[1.9]](#ref9)

Entre os principais problemas das plataformas existentes, estão:

* Suporte automatizado que dificulta a solução de problemas dos clientes.

* Falta de confiabilidade no processo de entrega, como, por exemplo, datas de entrega imprecisas, dificuldade em comunicação com o responsável pela entrega.

* Falta de confiabilidade se o item usado realmente está em um bom estado.

Criar uma nova plataforma com foco no comércio C2C, que aproxima compradores, vendedores e entregadores pode ajudar a solucionar os problemas enfrentados pelos participantes dos processos e ajudar a propor melhorias.

## 2. Participantes do processo

#### Vendedores

- **Produtos mais vendidos**: Roupas, calçados e acessórios (41%), eletrodomésticos (14%), celulares e livros (ambos com 17%), produtos eletronicos e itens para casa (16%).

- **Motivações**: Evitar o acumulo de itens desnecessários em casa, necessidade de dinheiro.

- **Idade**: A maior concentração de pessoas sem CNPJ fazendo vendas de produtos usados são indivíduos entre 18 e 28 anos.

- **Papel a ser desempenhado**: Anunciar produtos, responder dúvidas, negociar preços, confirmar vendas e preparar produtos para a entrega.[[1.5]](#ref5)

#### Compradores

- **Idade**: Brasileiros entre 25 e 34 anos são o maior grupo de consumidores de produtos de segunda mão, representam 27% do total.

- **Gênero**: No Brasil 53% do total de compras de segunda mão são feitas por mulheres. É um dado não muito significativo pois existem mais mulheres no pais.

- **Tipo de trabalho**: Trabalhadores de período integral são o grupo mais propenso a comprar itens de segunda mão.

- **Estado civil**: Solteiros e casados são os grupos mais propensos a adquirir produtos de segunda mão.

- **Papel a ser desempenhado**: Navegar na plataforma, buscar produtos, escolher produtos, entrar em contato com vendedores e entregadores, negociar frete, realizar compra e efetuar pagamento.[[1.6]](#ref6)

#### Entregadores

- **Idade**: Acima de 18 anos.

- **Gênero**: Predominantemente masculino.

- **Escolaridade**: A maior parte desse grupo tem o ensino médio completo.

- **Papel a ser desempenhado**: Receber informações de entrega, Negociar frete, coletar produtos com os vendedores, realizar entrega ao comprador.[[1.7]](#ref7)[[1.8]](#ref8)

## 3. Modelagem do processo de negócio

### 3.1. Análise da situação atual

Atualmente o processo de compra e venda de itens de segunda mão é realizado por meio de plataformas especializadas, como OLX, Enjoei, Facebook Marketplace, entre outras. O objetivo principal desses sistemas é conectar os vendedores e compradores, oferecendo um ambiente onde os usuários podem anunciar ou comprar produtos e negociar diretamente com os outros usuários interessados. 

As plataformas mais consolidadas costumam ter os seguintes processos definidos: 

* Os usuários criam uma conta e essa conta serve tanto para vender ou comprar produtos.

* Usuários interessados em comprar produtos visualizam as ofertas por meio de navegação por categorias ou filtros.

* A comunicação entre comprador e vendedor ocorre via chat.

* A negociação é feita apenas entre comprador e vendedor, a plataforma não interfere nesse processo. 

* Em plataformas como a OLX, a entrega pode ser combinada por ambas as partes, porém, em plataformas como o Enjoei a entrega é realizada por empresa terceirizada.

### 3.2. Descrição geral da proposta de solução

A proposta do sistema é o desenvolvimento de uma plataforma digital voltada para a compra e venda de itens de segunda mão. A plataforma tem funcionamento semelhante ao de plataformas já conhecidas como OLX e Enjoei. Porém, o projeto do EzOffer busca ir além do que o mercado ja oferta e busca incluir a integração de entregadores independentes para uma maior transparência no processo de entrega.

A plataforma permitirá que os usuários façam seus cadastros como um usuário comum (comprador e vendedor) ou entregador. Após a finalização de uma compra, o sistema disponibilizará as compras efetuadas e os detalhes físicos do produto vendido para os entregadores cadastrados, que irão se candidatar para fazer a entrega. A opção de incluir o entregador como um participante de alguns processos da plataforma, cria uma logística diferenciada. Muito mais humanizada e flexível, reduzindo os problemas encontrados em entregas terceirizadas e suportes automatizados.

A proposta busca fomentar o comércio de itens de segunda mão que indiretamente incentiva práticas de consumo consciente e sustentável, proporcionando a itens usados em bom estado um novo dono que busca suprir uma necessidade. 


### 3.3. Modelagem dos processos

[Controle de Usuário](processo-1-controle-usuario.md "Detalhamento do Processo 1.")

[Controle do Produto](processo-2-controle-produto.md "Detalhamento do Processo 2.")

[Compra e Venda](processo-3-compra-venda.md "Detalhamento do Processo 3.")

[Entregas](processo-4-entregas.md "Detalhamento do Processo 4.")

## 4. Projeto da solução

_O documento a seguir apresenta o detalhamento do projeto da solução. São apresentadas duas seções que descrevem, respectivamente: modelo relacional e tecnologias._

[Projeto da solução](solution-design.md "Detalhamento do projeto da solução: modelo relacional e tecnologias.")


## 5. Indicadores de desempenho

_O documento a seguir apresenta os indicadores de desempenho dos processos._

[Indicadores de desempenho dos processos](performance-indicators.md)


## 6. Interface do sistema

_A sessão a seguir apresenta a descrição do produto de software desenvolvido._ 

[Documentação da interface do sistema](interface.md)

## 7. Conclusão


O EzOffer foi o resultado de um trabalho que exigiu pesquisa e empenho dos participantes do grupo. Todo o processo do trabalho desde a sua ideia inicial até o começo da implementação foi pensado em desenvolver uma solução para um problema real e contemporâneo com potencial de impacto na sociedade. Todos os membros do grupo concordaram que a etapa de modelagem de processos foi crucial para organizar as tarefas da aplicação e desenvolver uma solução sólida que atendesse uma demanda. Os desafios encontrados no trabalho envolveram o uso do framework spring, banco de dados e modelagem de processos, esses desafios enriqueceram a experiência do grupo e fortaleceram as bases em disciplinas estudadas no semestre. Os membros julgaram o resultado obtido com o EzOffer satisfatório e concordaram que a disciplina do trabalho interdisciplinar 2 cumpriu o papel de oferecer um desafio plural no contexto tecnológico. 

# REFERÊNCIAS

<a id="ref1"></a>
**[1.1]** - **_E-Shopper Barometer traz preferências do consumidor e constata crescimento do e-commerce brasileiro_**
<br>
_Fonte: Ecommercebrasil, 2024 - Acessado em 19/08/2025. Link:_ https://www.ecommercebrasil.com.br/noticias/e-shopper-barometer-preferencias-do-consumidor-e-crescimento-do-e-commerce-brasileiro

<a id="ref2"></a>
**[1.2]** - **_Mercado global de moda de segunda mão atingirá US$ 367 bilhões até 2029, segundo ThredUp_**
<br>
_Fonte: Fashionnetwork.com, 2025 - Acessado em 19/08/2025. Link:_
https://br.fashionnetwork.com/news/Mercado-global-de-moda-de-segunda-mao-atingira-us-367-bilhoes-ate-2029-segundo-thredup,1713694.html

<a id="ref3"></a>
**[1.3]** - **_Experiência negativa determina abandono de marcas para 58% dos consumidores, aponta CX Trends 2024._**
<br>
_Fonte: Ecommercebrasil, 2024 - Acessado em 21/08/2025. Link:_
https://www.ecommercebrasil.com.br/noticias/experiencia-negativa-determina-abandono-de-marcas-para-58-dos-consumidores-diz-cx-trends-2024

<a id="ref4"></a>
**[1.4]** - **_Plataforma própria de entregas da Jadlog atende empreendedores e pessoas físicas que vendem produtos pela internet._**
<br>
_Fonte: Ecommercebrasil, 2024 - Acessado em 22/08/2025. Link:_
https://www.ecommercebrasil.com.br/noticias/plataforma-entregas-jadlog-atende-empreendedores

<a id="ref5"></a>
**[1.5]** - **_Brasileiros têm mais de R$ 2 mil em itens parados em casa, aponta estudo._**
<br>
_Fonte: Paranaibamais, 2025 - Acessado em 09/09/2025. Link:_
https://paranaibamais.com.br/economia/brasileiros-tem-mais-de-r-2-mil-em-itens-parados-em-casa-aponta-estudo/

<a id="ref6"></a>
**[1.6]** - **_Como são os brasileiros que compram produtos de segunda mão (e quais lojas eles preferem)?. Link:_**
<br>
_Fonte: YouGov, 2023 - Acessado em 09/09/2025. Link:_
https://business.yougov.com/pt/content/46291-brasileiros-compram-produtos-segunda-mao

<a id="ref7"></a>
**[1.7]** - **_Cresce 35% o número de motoristas e 18% os entregadores que trabalham com apps no Brasil, revela pesquisa do Cebrap._**
<br>
_Fonte: Associação brasileira de mobilidade e tecnologia, 2025 - Acessado em 09/09/2025. Link:_
https://amobitec.org/cresce-35-o-numero-de-motoristas-e-18-os-entregadores-que-trabalham-com-apps-no-brasil-revela-cebrap/

<a id="ref8"></a>
**[1.8]** - **_Pesquisa indica que 30% dos motoristas de aplicativo preferem trabalhar com entrega de produtos._**
<br>
_Fonte: Estadão, 2024 - Acessado em 09/09/2025. Link:_
https://mobilidade.estadao.com.br/mobilidade-para-que/empreender/motoristas-de-aplicativo-preferem-entrega-de-produtos/

<a id="ref9"></a>
**[1.9]** - **_Consumidores buscam produtos de segunda mão em redes sociais, mostra pesquisa._**
<br>
_Fonte: Ecommercebrasil, 2024 - Acessado em 10/09/2025. Link:_
https://www.ecommercebrasil.com.br/noticias/consumidores-buscam-produtos-de-segunda-mao-em-redes-sociais-mostra-pesquisa


# APÊNDICES


_Atualizar os links e adicionar novos links para que a estrutura do código esteja corretamente documentada._


## Apêndice A - Código fonte

[Código do front-end](../src/front) -- repositório do código do front-end

[Código do back-end](../src/back)  -- repositório do código do back-end


## Apêndice B - Apresentação final


[Slides da apresentação final](presentations/)


[Vídeo da apresentação final](video/)






