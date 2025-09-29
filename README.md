#  Monitoramento e Alerta de Alagamentos nos Bairros Costeiros

Este projeto implementa uma API RESTful para monitorar o nível de precipitação nos bairros costeiros de Fortaleza (Praia do Futuro, Mucuripe, Pirambu) e disparar alertas automáticos para sistemas da Defesa Civil, buscando minimizar os impactos de alagamentos.

---

## 1. Análise e Planejamento

### 1.1. Problema e Proposta
**Problema:**  
Bairros costeiros como Praia do Futuro, Mucuripe e Pirambu sofrem com alagamentos em períodos de chuvas intensas, necessitando de uma resposta rápida da Defesa Civil e comunicação ágil com os moradores.  

**Proposta de Solução:** Criar um sistema de API para:
- Integrar dados de sensores pluviométricos (simulados via **POST**).  
- Acionar alertas imediatos aos sistemas da Defesa Civil (simulado via `console.log`).  
- Fornecer previsão do tempo para subsidiar decisões operacionais.  

### 1.2. Protocolos de Integração
- **REST/HTTP:** Protocolo principal para comunicação com a API.  
- **JSON:** Formato de dados para comunicação (entrada e saída).  
- **Integração Externa:** Comunicação com a API **Open-Meteo** para buscar dados de previsão do tempo (**GET**).  
- **Integração Futura (Simulada):** O alerta de alagamento (`POST /chuva > 80mm`) simula um futuro `axios.post` para o sistema de notificação da Defesa Civil.  

---

## 2. Arquitetura e Tecnologia

### 2.1. Stack Tecnológica

| Componente | Tecnologia | Função |
|------------|------------|--------|
| Linguagem  | Node.js    | Ambiente de execução |
| Framework  | Express    | Criação da API RESTful de alerta |
| HTTP Client| Axios      | Requisições à API externa (Open-Meteo) |
| Testes     | Jest & Supertest | Testes unitários programáticos |

### 2.2. Diagrama de Arquitetura (Conceitual)
- **Usuário/Sensor:** Envia um **POST** com o nível de chuva para a API.  
- **API Node/Express:**  
  - Rota `/chuva`: Valida dados e, se `>80mm`, dispara alerta (via `console.log`, simulando um `axios.post` futuro).  
  - Rota `/previsao`: Usa o Axios para consultar a API **Open-Meteo** (API Externa).  
- **Sistema de Alerta (Futuro):** Receberia o alerta de risco de alagamento.  

---

## 3. Configuração do Ambiente

### Pré-requisitos
- Node.js 
- npm (já incluso no Node.js)  

### Instalação e Execução
```bash
# Clone o repositório
git clone https://github.com/vievamps/api-alerta-chuva-fortaleza
cd api-alerta-chuva-fortaleza

# Instale as dependências
npm install

# Execute o servidor
npm start 
# ou
node src/index.js
```

A API estará acessível em:  
`http://localhost:3000`

---

## 4. Documentação de Endpoints

### 4.1. Registrar Nível de Chuva (Alerta)
Registra o nível de precipitação em um bairro e dispara um alerta se o valor for alto.  

- **URL:** `/chuva`  
- **Método:** `POST`  
- **Body (JSON):**
```json
{ "bairro": "centro", "nivelChuva": 95 }
```
- **Respostas:**
  - `200 OK`: Registro normal ou Alerta acionado.  
  - `400 Bad Request`: Dados incompletos.  

---

### 4.2. Consultar Previsão do Tempo
Busca a previsão de precipitação horária (os próximos 5 valores) em um bairro, integrando com a API Open-Meteo.  

- **URL:** `/previsao/:bairro`  
- **Método:** `GET`  
- **Exemplo:** `/previsao/praia-do-futuro`  
- **Respostas:**
  - `200 OK`: Retorna a previsão (array de 5 valores em mm).  
  - `404 Not Found`: Bairro não mapeado nas coordenadas internas.  
  - `500 Internal Server Error`: Falha na comunicação com a API Open-Meteo.  

---

## 5. Testes Unitários

O projeto possui testes unitários (**Jest + Supertest**) para garantir a integridade dos endpoints.  

### Execução dos Testes
```bash
npm test
```

**Testes Cobertos:**
- `POST /chuva`: Sucesso, Alerta, Erro de campo.  
- `GET /previsao/:bairro`: Sucesso (Mock), Bairro não encontrado, Erro de API externa (Mock).  

---

## 6. Papéis e Responsabilidades (Time)

| Membro da Equipe             | Papel/Função                  | Responsabilidades |
|-------------------------------|-------------------------------|------------------|
| **Yngrid Santos Holanda**     | Desenvolvedora Backend Líder / Versionamento | Estrutura do servidor Express, lógica de rotas e gestão do Git/GitHub |
| **Geovani Alves Saraiva**     | Desenvolvedor Backend / Integração | Integração com APIs externas (Axios/Open-Meteo) e lógica do alerta |
| **Vitor Alexandre Melo Costa**| Engenheiro de Qualidade (QA)  | Desenvolvimento de testes unitários (Jest) e validação manual (Insomnia) |
| **Emerson Leonardo de Lima Pinto** | Analista de Requisitos | Elaboração dos requisitos funcionais/não-funcionais e análise de viabilidade |
| **Diego Ferreira Santiago**   | Analista de Sistemas          | Definição da visão geral da arquitetura e suporte técnico |
| **Fabrício Silva dos Santos** | Analista de Documentação      | Redação e finalização da documentação técnica e README.md |

---
