const removeDiacritics = (str) =>
  str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const kw = {
  CRITICAS: ['parado', 'offline', 'nao funciona', 'não funciona', 'down', 'fora do ar'],
  ALTAS: ['erro', 'bug', 'lento', 'lentidao', 'lentidão', 'falha de acesso'],
  MEDIAS: ['duvida', 'dúvida', 'como fazer', 'ajuda', 'orientacao', 'orientação']
};

// cria padrões regex com word boundaries (case-insensitive)
const buildPatterns = () => {
  const map = {};
  Object.keys(kw).forEach(k => {
    map[k] = kw[k].map(w => {
      const normalized = removeDiacritics(w);
      // escape regex metacharacters:
      const esc = normalized.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      return new RegExp(`\\b${esc}\\b`, 'i'); // i aqui for safety
    });
  });
  return map;
};
const patterns = buildPatterns();

function containsAny(text, patternList) {
  if (!text) return false;
  const normalized = removeDiacritics(text).toLowerCase();
  return patternList.some(re => re.test(normalized));
}

/**
 * calculaUrgencia(descricao, tipo_cliente) -> 'BAIXA'|'MEDIA'|'ALTA'|'CRITICA'
 */
function calculaUrgencia(descricao, tipo_cliente) {
  const tipo = (tipo_cliente || '').toUpperCase();
  const isCrit = containsAny(descricao, patterns.CRITICAS);
  const isAlta = containsAny(descricao, patterns.ALTAS);
  const isMedia = containsAny(descricao, patterns.MEDIAS);

  // regra de prevalência: Critica > Alta > Media
  if (tipo === 'PREMIUM') {
    if (isCrit) return 'CRITICA';
    if (isAlta) return 'ALTA';
    return 'MEDIA';
  }
  if (tipo === 'BASICO') {
    if (isCrit) return 'ALTA';
    if (isAlta) return 'MEDIA';
    return 'BAIXA';
  }
  // GRATUITO
  if (tipo === 'GRATUITO') {
    if (isCrit) return 'MEDIA';
    return 'BAIXA';
  }
  // fallback
  return 'BAIXA';
}

module.exports = { calculaUrgencia, removeDiacritics, patterns };
