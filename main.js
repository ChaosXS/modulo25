// Exercício independente: catálogo e operações com arrays.
const catalogo = [
  { id: 1, titulo: 'Introdução a JavaScript', preco: 35, estoque: 2 },
  { id: 2, titulo: 'HTML e CSS', preco: 25, estoque: 0 },
  { id: 3, titulo: 'Lógica de Programação', preco: 40, estoque: 3 }
];

function disponiveis(produtos) {
  return produtos.filter(produto => produto.estoque > 0);
}

function buscar(produtos, termo) {
  const consulta = termo.trim().toLocaleLowerCase('pt-BR');
  return produtos.filter(produto => produto.titulo.toLocaleLowerCase('pt-BR').includes(consulta));
}

function valorEstoque(produtos) {
  return produtos.reduce((total, produto) => total + produto.preco * produto.estoque, 0);
}

function vender(produtos, id, quantidade = 1) {
  const produto = produtos.find(item => item.id === id);
  if (!produto) throw new Error('Produto não encontrado');
  if (!Number.isInteger(quantidade) || quantidade < 1) throw new Error('Quantidade inválida');
  if (quantidade > produto.estoque) throw new Error('Estoque insuficiente');
  return produtos.map(item => item.id === id ? { ...item, estoque: item.estoque - quantidade } : { ...item });
}

module.exports = { catalogo, disponiveis, buscar, valorEstoque, vender };

if (require.main === module) {
  console.log('Disponíveis:', disponiveis(catalogo));
  console.log('Busca por JavaScript:', buscar(catalogo, 'javascript'));
  console.log('Valor do estoque:', valorEstoque(catalogo));
  console.log('Após a venda:', vender(catalogo, 1, 1));
}
