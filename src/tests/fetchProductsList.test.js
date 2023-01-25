import './mocks/fetchSimulator';
import { fetchProductsList } from '../helpers/fetchFunctions';
import computadorSearch from './mocks/search';

// implemente seus testes aqui
describe('Teste a função fetchProductsList', () => {
  it('fetchProductsList é uma função', () => {
    expect(fetchProductsList).toBeInstanceOf(Function);
  });
  it('Retona um erro ao não ser passado nenhum parâmetro', () => {
    expect( () => fetchProductsList()).rejects.toThrow('Termo de busca não informado');
  });

  it('fetch é chamado ao executar fetchProductsList',  async () => {
    fetchProductsList('computador');
    expect(fetch).toHaveBeenCalledWith('https://api.mercadolibre.com/sites/MLB/search?q=computador');
  });

  it('fetch é chamado com o endpoint correto ao executar fetchProductsList', async () => {
    fetchProductsList('computador');
    expect(fetch).toHaveBeenCalled();
  });

  it('fetch retorna um objeto', async () => {
    expect(await fetchProductsList('computador')).toEqual(computadorSearch);
  });
});
