import { searchCep } from './helpers/cepFunctions';
import './style.css';
import { fetchProduct, fetchProductsList } from './helpers/fetchFunctions';
import { createProductElement, createCartProductElement } from './helpers/shopFunctions';
import { getSavedCartIDs, priceTotal } from './helpers/cartFunctions';

document.querySelector('.cep-button').addEventListener('click', searchCep);
const section = document.querySelector('.products');

const verificaTrue = () => {
  const carregando = document.createElement('h1');
  carregando.className = ('loading');
  carregando.innerHTML = 'Carregando...';
  section.appendChild(carregando);
};
const verificaFalse = () => {
  const carregando = document.querySelector('.loading');
  section.removeChild(carregando);
};

const listaProdutos = async () => {
  try {
    verificaTrue();
    const produto = await fetchProductsList('computador');
    produto.forEach((prod) => {
      const add = createProductElement(prod);
      section.appendChild(add);
    });
  } catch {
    const erro = document.createElement('h1');
    erro.className = ('error');
    erro.innerHTML = 'Algum erro ocorreu, recarregue a página e tente novamente';
    section.appendChild(erro);
  }
  verificaFalse();
};

listaProdutos();

const onLoad = async () => {
  const seletor = document.querySelector('.cart__products');
  const ids = getSavedCartIDs();
  const produtos = ids.map(async (produto) => {
    const retorno = await fetchProduct(produto);
    seletor.appendChild(createCartProductElement(retorno));
    priceTotal();
  });
  return produtos;
};

window.onload = (onLoad());
