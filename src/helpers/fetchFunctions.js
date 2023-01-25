export const fetchProduct = () => {
  // seu código aqui
};

export const fetchProductsList = async (termo) => {
  if (termo === undefined) {
    throw new Error('Termo de busca não informado');
  }
  const API_URL = `https://api.mercadolibre.com/sites/MLB/search?q=${termo}`;
  const response = await fetch(API_URL);
  const data = await response.json();
  const result = data.results;
  return result;
};
