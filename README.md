# EzOffer

Desenvolver uma plataforma de compra, venda e que fornecerá a todos os participantes de uma plataforma de vendas C2C, um ecossistema que trará mais conforto e confiança no processo de compra e entrega de suas mercadorias.

## Integrantes

* [André Kirst Lages](https://github.com/Aklages)
* [Bruno Henrique Figueiredo Pimenta](https://github.com/brunokilo)
* [Filipe José Braga Dias](https://github.com/Felpor-cmd)
* [João Vitor Porto Lorencini](https://github.com/jvplorencini)
* [Lucca Maximo Duarte](https://github.com/LuccaMaximo)

## Professor

* Eveline Alonso Veloso
* Juliana Amaral Baroni de Carvalho 

## Instruções de utilização

### 1. **Node.js** (Frontend)
- Download: https://nodejs.org/
- Versão: 18.x ou superior
- Verificar: `node --version` e `npm --version`

### 2. **Java 17** (Backend)
- Download: https://adoptium.net/
- Verificar: `java --version`

### 3. **Docker**
- Download: https://www.docker.com/products/docker-desktop/
- Verificar: `docker --version` e `docker-compose --version`

### 4. Clone o projeto
```bash
git clone <url-do-repositorio>
cd ezoffer

# Backend (Spring Boot)
cd src/back
./mvnw spring-boot:run

# Frontend (React) - Em outro terminal
cd src/front
npm install
npm run dev

# Docker 
cd src/back/utils
docker-compose up -d
```

## Histórico de versões

* 1.0
    * Versão Final
