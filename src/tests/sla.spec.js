const { calculaUrgencia } = require('../src/services/sla');

describe('Regra de Urgência - RF004', () => {
  test('Cenário 1: PREMIUM com "parado" -> CRITICA', () => {
    expect(calculaUrgencia('Sistema parado na filial', 'PREMIUM')).toBe('CRITICA');
  });

  test('Cenário 2: BASICO com "parado" -> ALTA', () => {
    expect(calculaUrgencia('Está parado', 'BASICO')).toBe('ALTA');
  });

  test('Cenário 3: GRATUITO com "lento" -> BAIXA', () => {
    expect(calculaUrgencia('Sistema lento ao carregar', 'GRATUITO')).toBe('BAIXA');
  });

  test('Cenário 4: PREMIUM "dúvida" e "não funciona" -> CRITICA (prevalência)', () => {
    expect(calculaUrgencia('dúvida sobre uso; não funciona em tela X', 'PREMIUM')).toBe('CRITICA');
  });

  test('Cenário 5: BASICO sem palavras-chave -> BAIXA', () => {
    expect(calculaUrgencia('Solicito verificação do cadastro', 'BASICO')).toBe('BAIXA');
  });

  test('Cenário 6: PREMIUM com "AJUDA" -> MEDIA (case insensitive)', () => {
    expect(calculaUrgencia('AJUDA com configurações', 'PREMIUM')).toBe('MEDIA');
  });

  // edge cases
  test('Prioriza crítica sobre alta e média', () => {
    expect(calculaUrgencia('parado e erro grave', 'PREMIUM')).toBe('CRITICA');
  });

  test('remover acentos funciona', () => {
    expect(calculaUrgencia('nao funciona', 'PREMIUM')).toBe('CRITICA');
  });

});

/// estes testes cobrem as principais regras e a regra de precedência RN004
/// cd backend 
///npm install
///npm test
