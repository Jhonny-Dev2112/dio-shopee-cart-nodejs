// importando as funções das outras partições
import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

//criando carrinho e lista de desejos para armazenar os itens
const myCart = [];
const myWishList = [];

console.log("Welcome to your Shopee Cart!")

 //criando os itens
const item1 = await createItem ("Hotwheels Ferrari", 20.99, 1);
const item2 = await createItem ("Hotwheels Lamborghini", 39.99, 3);

// adicionando 2 itens
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// deletando um item do carrinho
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

// listando itens que existem no carrinho
await cartService.displayCart(myCart);

//await cartService.deleteItem(myCart, "Hotwheels Lamborghini"); //opção 1 pra excluir
//await cartService.deleteItem(myCart, item1.name); //opção 2 pra excluir

await cartService.calculateTotal(myCart);