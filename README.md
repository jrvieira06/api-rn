# 📍 Buscador de CEP - React Native

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![API](https://img.shields.io/badge/API-ViaCEP-fe7d37?style=for-the-badge)

> Aplicativo móvel desenvolvido para consulta de endereços brasileiros utilizando a API pública ViaCEP.

## 📱 Sobre o Projeto

Este projeto foi desenvolvido com a ajuda de um dos meus melhores amigos ( Gemini🤖) como parte de um estudo sobre **Consumo de APIs REST** em React Native. O aplicativo permite que o usuário digite um CEP e receba instantaneamente os dados do endereço (Rua, Bairro, Cidade, Estado), mantendo um histórico visual das últimas buscas realizadas em tela.

## ✨ Funcionalidades

-   🔍 **Busca de Endereço:** Consulta automática de CEPs via API.
-   📜 **Histórico de Buscas:** Lista dinâmica (`FlatList`) que armazena as consultas recentes no topo.
-   ✅ **Validação de Input:** O campo aceita apenas números e valida se o tamanho do CEP está correto.
-   ⚠️ **Tratamento de Erros:** Alertas visuais caso o CEP não exista ou haja erro de conexão.
-   ⌨️ **UX:** Fechamento automático do teclado ao buscar e limpeza de campo facilitada.

## 🛠️ Tecnologias Utilizadas

-   **React Native** (Framework principal)
-   **TypeScript** (Tipagem estática para maior segurança do código)
-   **Fetch API** (Para requisições HTTP)
-   **React Hooks** (`useState` para gerenciamento de estado)
-   **ViaCEP** (API Pública de consulta de CEPs)


## 🚀 Como rodar o projeto

Pré-requisitos: Você precisa ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

1. **Clone o repositório**
   ```bash
   git clone [https://github.com/SEU-USUARIO/NOME-DO-REPO.git](https://github.com/SEU-USUARIO/NOME-DO-REPO.git)
