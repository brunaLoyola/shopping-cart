import { searchCep } from './helpers/cepFunctions';
import './style.css';
import { fetchProductsList } from './helpers/fetchFunctions';
import { createProductElement } from './helpers/shopFunctions';

document.querySelector('.cep-button').addEventListener('click', searchCep);
const section = document.querySelector('.products');

const produto = await fetchProductsList('computador');

produto.forEach((prod) => {
  const add = createProductElement(prod);
  section.appendChild(add);
});

createProductElement(product);
