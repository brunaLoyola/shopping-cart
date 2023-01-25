import './mocks/fetchSimulator';
import { fetchProduct } from '../helpers/fetchFunctions';
import product from './mocks/product';

// implemente seus testes aqui
describe('Teste a função fetchProduct', () => {
  it('Teste se fetchProduct é uma função', () => {
    expect(fetchProduct).toBeInstanceOf(Function);
  });
  it('Teste se, ao chamar a função fetchProduct com o argumento do produto "MLB1405519561", a função fetch utiliza o endpoint', async () => {
    fetchProduct('MLB1405519561');
    expect(fetch).toHaveBeenCalled();
  });
  it('Teste se o retorno da função fetchProduct com o argumento do produto "MLB1405519561" é uma estrutura de dados igual ao objeto produto que já está importado no arquivo.', async () => {
    expect(await fetchProduct('MLB1405519561')).toEqual(product);
  });
  it('Retona um erro ao não ser passado nenhum parâmetro', () => {
    expect( () => fetchProduct()).rejects.toThrow('ID não informado');
  });
});
