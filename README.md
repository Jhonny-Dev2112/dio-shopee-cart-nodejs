# 🛒 Shopee Cart - Node.js

Projeto desenvolvido durante o curso de **Node.js** da **DIO**, com o objetivo de simular um carrinho de compras inspirado na Shopee.

A aplicação foi construída em JavaScript utilizando Node.js e trabalha conceitos fundamentais como modularização, criação de serviços, manipulação de arrays, objetos, funções assíncronas e ES Modules.

## 📌 Objetivo do Projeto

O objetivo deste projeto é criar a lógica de um carrinho de compras, permitindo adicionar itens, remover unidades, deletar produtos, listar os itens adicionados e calcular o valor total da compra.

O projeto roda diretamente no terminal, simulando o comportamento básico de um carrinho de e-commerce.

## 🚀 Funcionalidades

* Adicionar item ao carrinho
* Remover uma unidade de um item
* Deletar um item do carrinho
* Listar todos os itens do carrinho
* Calcular o valor total dos produtos
* Criar itens com nome, preço, quantidade e subtotal

## 🧠 Conceitos Aplicados

Durante o desenvolvimento deste projeto, foram aplicados conceitos importantes de JavaScript e Node.js:

### Modularização

O projeto foi separado em módulos para deixar o código mais organizado e fácil de manter.

A lógica do carrinho fica em um arquivo separado, enquanto a criação dos itens fica em outro módulo.

```js
import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";
```

Essa separação ajuda a aplicar o princípio de responsabilidade única, onde cada arquivo tem uma função específica dentro do projeto.

### ES Modules

O projeto utiliza o padrão moderno de módulos do JavaScript, habilitado no `package.json` com:

```json
"type": "module"
```

Com isso, é possível utilizar `import` e `export` no lugar de `require` e `module.exports`.

### Funções Assíncronas

As funções foram criadas utilizando `async`, simulando uma estrutura mais próxima de aplicações reais, onde operações podem depender de chamadas assíncronas, como banco de dados, APIs ou serviços externos.

Exemplo:

```js
async function addItem(userCart, item) {
    userCart.push(item);
}
```

### Manipulação de Arrays

O carrinho é representado por um array:

```js
const myCart = [];
```

Os itens são adicionados, removidos e percorridos utilizando métodos nativos do JavaScript, como:

* `push()`
* `splice()`
* `findIndex()`
* `forEach()`
* `reduce()`

### Objetos

Cada item do carrinho é representado por um objeto contendo nome, preço, quantidade e subtotal.

```js
{
    name,
    price,
    quantity,
    subtotal
}
```

Isso permite organizar melhor as informações de cada produto.

### Cálculo de Subtotal

Cada item possui uma função responsável por calcular seu próprio subtotal:

```js
subtotal: () => price * quantity
```

O subtotal representa o preço do produto multiplicado pela quantidade adicionada ao carrinho.

### Cálculo do Total

O total do carrinho é calculado utilizando o método `reduce()`:

```js
const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
```

Esse método percorre todos os itens do carrinho e soma os subtotais para encontrar o valor final da compra.

## 📂 Estrutura do Projeto

```txt
dio-shopee-cart-nodejs/
│
├── src/
│   ├── services/
│   │   ├── cart.js
│   │   └── item.js
│   │
│   └── index.js
│
├── package.json
└── README.md
```

## 📄 Descrição dos Arquivos

### `src/index.js`

Arquivo principal da aplicação. Ele é responsável por:

* Importar os serviços do carrinho
* Criar o carrinho
* Criar os itens
* Adicionar itens ao carrinho
* Remover unidades
* Exibir os itens no terminal
* Calcular o total da compra

### `src/services/cart.js`

Arquivo responsável pelas ações do carrinho.

Funções disponíveis:

* `addItem()`
* `deleteItem()`
* `removeItem()`
* `displayCart()`
* `calculateTotal()`

### `src/services/item.js`

Arquivo responsável pela criação dos itens do carrinho.

Ele contém a função `createItem()`, que recebe nome, preço e quantidade, retornando um objeto com os dados do produto.

## 💻 Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/dio-shopee-cart-nodejs.git
```

### 2. Acesse a pasta do projeto

```bash
cd dio-shopee-cart-nodejs
```

### 3. Execute o projeto

```bash
node src/index.js
```

Ou, se estiver usando o script `start` no `package.json`:

```bash
npm start
```

## 🧪 Exemplo de Uso

No arquivo `index.js`, os itens são criados da seguinte forma:

```js
const item1 = await createItem("Hotwheels Ferrari", 20.99, 1);
const item2 = await createItem("Hotwheels Lamborghini", 39.99, 3);
```

Depois, eles são adicionados ao carrinho:

```js
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
```

Também é possível remover unidades de um item:

```js
await cartService.removeItem(myCart, item2);
```

E calcular o total:

```js
await cartService.calculateTotal(myCart);
```

## 📌 Regras de Negócio

* Um item pode ser adicionado ao carrinho.
* Um item pode ser removido por unidade.
* Caso a quantidade do item seja maior que 1, apenas uma unidade é removida.
* Caso a quantidade do item seja igual a 1, o item é removido completamente do carrinho.
* O carrinho pode ser listado no terminal.
* O valor total é calculado com base no subtotal de cada item.

## 🔄 Fluxo da Aplicação

```txt
Início da aplicação
        ↓
Criação do carrinho
        ↓
Criação dos itens
        ↓
Adição dos itens ao carrinho
        ↓
Remoção ou exclusão de itens
        ↓
Listagem dos produtos
        ↓
Cálculo do total
        ↓
Fim da aplicação
```

## 🛠️ Tecnologias Utilizadas

* Node.js
* JavaScript
* ES Modules
* NPM

## 📚 Aprendizados

Com este projeto, foi possível praticar:

* Organização de projeto em Node.js
* Separação de responsabilidades
* Importação e exportação de módulos
* Criação de funções reutilizáveis
* Manipulação de arrays e objetos
* Uso de métodos modernos do JavaScript
* Simulação de regras de negócio de um carrinho de compras

## 🚧 Possíveis Melhorias Futuras

* Permitir entrada de dados pelo usuário via terminal
* Adicionar sistema de menu interativo
* Criar validações para itens duplicados
* Atualizar quantidade automaticamente ao adicionar o mesmo produto
* Formatador de moeda para valores em reais
* Implementar testes automatizados
* Criar uma versão com API REST usando Express

## 👨‍💻 Autor

Desenvolvido por **Jhonatan Fernandes Santana** durante o curso de Node.js da **DIO**.