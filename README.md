# Arquitetura Hexagonal

Projeto com backend em Node.js, TypeScript e Express, organizado em torno de uma arquitetura hexagonal para cadastro de usuarios.

## Estrutura principal

- `projeto/`: aplicacao principal com API Express, regra de negocio e frontend estatico servido pelo proprio backend
- `backend/backend/projeto/`: copia paralela existente no repositorio, mantida sem alteracao estrutural
- `script/`: scripts auxiliares do projeto

## Como rodar

Opcao 1, pela raiz do repositorio:

```bash
npm run dev
```

Opcao 2, entrando na pasta principal da aplicacao:

```bash
cd projeto
```

2. Instale as dependencias:

```bash
npm install
```

3. Rode em desenvolvimento:

```bash
npm run dev
```

Tambem existe um atalho em `backend/backend` para executar o pacote interno de la:

```bash
cd backend/backend
npm run dev
```

Abra no navegador:

```text
http://localhost:4000
```

## API

- `POST /usuarios`

Payload esperado:

```json
{
  "nome": "Seu nome",
  "email": "voce@dominio.com",
  "senha": "sua-senha"
}
```

## Validacao

Dentro de `projeto/`:

```bash
npm run build
npm test -- --runInBand
```
