export const fetchProduct = async (productID) => {
  if (productID === undefined) {
    throw new Error('ID não informado');
  }
  const API_URL = `https://api.mercadolibre.com/items/${productID}`;
  const response = await fetch(API_URL);
  const data = await response.json();
  return data;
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
