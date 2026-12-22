const { test } = require('node:test');
const assert = require('node:assert/strict');
const { catalogo, disponiveis, buscar, valorEstoque, vender } = require('./main');

test('filtra itens em estoque', () => assert.deepEqual(disponiveis(catalogo).map(p => p.id), [1, 3]));
test('busca sem distinção de maiúsculas e espaços', () => assert.deepEqual(buscar(catalogo, ' JAVASCRIPT ').map(p => p.id), [1]));
test('calcula valor total e catálogo vazio', () => {
  assert.equal(valorEstoque(catalogo), 190);
  assert.equal(valorEstoque([]), 0);
});
test('venda altera somente uma cópia do estoque', () => {
  const novo = vender(catalogo, 1, 2);
  assert.equal(novo[0].estoque, 0);
  assert.equal(catalogo[0].estoque, 2);
  assert.equal(novo[2].estoque, 3);
  assert.notEqual(novo[2], catalogo[2]);
});
test('rejeita vendas inválidas', () => {
  assert.throws(() => vender(catalogo, 99), /não encontrado/);
  assert.throws(() => vender(catalogo, 1, 3), /insuficiente/);
  for (const quantidade of [0, -1, 1.5, NaN]) assert.throws(() => vender(catalogo, 1, quantidade), /inválida/);
});
