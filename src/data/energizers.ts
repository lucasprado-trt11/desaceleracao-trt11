/**
 * Pausas energizantes, adaptadas (em português, com palavras próprias) do recurso
 * "Energizing Break Activities" — Workplace Strategies for Mental Health / The Canada Life Assurance Company.
 * Só constam dados que a fonte traz: nada de duração, material ou benefício foi acrescentado.
 * Não incluídas de propósito: "Stairway/Activity Challenge" (lista de nomes por uso de escadas) e
 * "Walk or Wheel to Wellness" (medição por pedômetro), porque o portal não mede nem compara pessoas.
 */
export type Energizer = {
  id: string;
  slug: string;
  title: string;
  original: string;
  what: string;
  /** Duração indicada pela fonte; ausente quando a fonte não indica. */
  duration?: string;
  /** Materiais citados pela fonte; vazio quando não há. */
  materials: string[];
  optionalMaterials?: string[];
  setting?: string;
  benefit: string;
};

export const ENERGIZERS_SOURCE = {
  title: 'Energizing Break Activities',
  publisher: 'Workplace Strategies for Mental Health (The Canada Life Assurance Company)',
  url: 'https://www.workplacestrategiesformentalhealth.com/resources/energizing-break-activities',
};

export const energizers: Energizer[] = [
  { id: 'e1', slug: 'sacudida-de-energia', title: 'Sacudida de energia', original: 'Energy Shake', what: 'Em pé ao lado da mesa, sentado(a) na cadeira ou em outro lugar confortável, sacuda o corpo todo.', materials: [], optionalMaterials: ['música'], setting: 'Escritório', benefit: 'Energiza o corpo e libera tensão.' },
  { id: 'e2', slug: 'mini-golfe-com-xicaras', title: 'Mini golfe com xícaras de café', original: 'Play Mini Putt with Coffee Cups', what: 'Fixe xícaras de papel no chão com fita adesiva e jogue bolinhas de golfe ou bolas antiestresse até elas.', materials: ['xícaras de papel', 'fita adesiva', 'taco de golfe ou bola antiestresse'], setting: 'Escritório', benefit: 'Energiza a equipe e constrói camaradagem.' },
  { id: 'e4', slug: 'entrega-de-correio', title: 'Entrega de correio', original: 'Mail Delivery', what: 'Entregue pessoalmente, a pé ou em cadeira de rodas, um elogio, um bilhete ou um mimo a colegas.', duration: 'No mínimo 10 minutos', materials: ['bilhetes ou pequenos presentes'], setting: 'Escritório', benefit: 'Exercício e fortalecimento das relações.' },
  { id: 'e5', slug: 'gire-o-corpo', title: 'Gire o corpo', original: 'Get Twisting', what: 'Use um arco de bambolê para movimentar braços ou cintura.', materials: ['arco de bambolê'], setting: 'Escritório', benefit: 'Movimento e riso.' },
  { id: 'e6', slug: 'beneficios-da-agua', title: 'Benefícios da água', original: 'Benefits of Water', what: 'Beba oito copos de água de 8 onças (cerca de 240 ml) por dia, com um lembrete a cada 90 minutos.', duration: 'Lembrete a cada 90 minutos', materials: ['água'], optionalMaterials: ['borrifador, para ambientes quentes'], setting: 'Escritório', benefit: 'Hidratação e energia.' },
  { id: 'e7', slug: 'beba-energia', title: 'Beba energia', original: 'Drink in Some Energy', what: 'Prepare e aproveite vitaminas (smoothies) de frutas e vegetais.', materials: ['liquidificador', 'banana congelada', 'espinafre', 'frutas congeladas', 'leite'], setting: 'Escritório', benefit: 'Segundo a fonte, lanches saudáveis feitos com ingredientes naturais podem dar energia.' },
  { id: 'e8', slug: 'jogue-bola', title: 'Jogue bola', original: 'Play Catch!', what: 'Jogue frisbee, bolas de espuma, basquete ou balões.', duration: '10 a 15 minutos', materials: ['caixa com equipamentos esportivos'], setting: 'Escritório, em ambiente interno ou externo', benefit: 'Energiza a equipe e constrói camaradagem.' },
  { id: 'e9', slug: 'escapada', title: 'Escapada', original: 'Break Away', what: 'Inclua exercício ao longo do dia, como caminhadas ou o trajeto de ida e volta ao trabalho.', duration: 'No mínimo 10 minutos', materials: ['equipamento de exercício'], setting: 'Escritório e trajeto até o trabalho', benefit: 'Segundo a fonte, reduz o estresse e aumenta a produtividade.' },
  { id: 'e11', slug: 'mexa-o-corpo', title: 'Mexa o corpo', original: 'Move Your Body', what: 'Reserve na agenda, todos os dias, um tempo para alongar e relaxar.', duration: '5 a 15 minutos', materials: ['vídeos guiados (disponíveis no site da fonte)'], setting: 'Escritório', benefit: 'Segundo a fonte, melhora o foco e a produtividade.' },
  { id: 'e12', slug: 'colabore-em-movimento', title: 'Colabore em movimento', original: 'Collaborate While You Move', what: 'Faça reuniões enquanto caminha ou se desloca.', duration: '10 a 15 minutos', materials: ['gravador ou aplicativo de memorando'], setting: 'Escritório ou espaço externo', benefit: 'Aumenta o fluxo sanguíneo e a geração de ideias, segundo a fonte.' },
  { id: 'e13', slug: 'mexa-se-ao-som-da-musica', title: 'Mexa-se ao som da música', original: 'Move to the Music!', what: 'Dance com as suas músicas favoritas.', duration: '10 a 15 minutos', materials: ['música'], optionalMaterials: ['alto-falantes', 'luzes de dança'], setting: 'Escritório ou online', benefit: 'Energiza o corpo e a mente e reduz o estresse, segundo a fonte.' },
  { id: 'e14', slug: 'dia-do-elogio-ao-colega', title: 'Dia do elogio ao colega', original: 'Plan a "Compliment a Coworker" Day', what: 'Envie elogios sinceros e específicos por e-mail, mensagem ou pessoalmente.', materials: [], setting: 'Escritório', benefit: 'Melhora o bem-estar mental e reduz o estresse, segundo a fonte.' },
  { id: 'e15', slug: 'va-mais-longe', title: 'Vá mais longe', original: 'Go the Distance', what: 'Faça escolhas que afastem você da mesa, como usar a impressora mais distante ou o banheiro mais longe.', duration: 'Lembrete a cada 90 minutos', materials: [], optionalMaterials: ['temporizador'], setting: 'Escritório', benefit: 'Aumenta a atividade e traz pausas energizantes.' },
  { id: 'e16', slug: 'reconhecer-pontos-fortes', title: 'Reconhecer pontos fortes', original: 'Practice Strengths Spotting', what: 'Escreva sobre os pontos fortes de colegas, observando, por exemplo, criatividade, gentileza e senso de justiça.', duration: 'Alguns minutos', materials: ['papel e caneta'], optionalMaterials: ['avaliação online gratuita'], setting: 'Escritório', benefit: 'Reconhece qualidades positivas nas pessoas.' },
  { id: 'e17', slug: 'blocos-de-montar', title: 'Blocos de montar', original: 'Building Blocks', what: 'Deixe blocos de montar (como LEGO) em um espaço comum para usar durante as pausas.', materials: ['blocos de montar'], setting: 'Escritório, em espaço compartilhado', benefit: 'Uma pausa mental criativa que melhora o trabalho em equipe, segundo a fonte.' },
  { id: 'e18', slug: 'jogo-dos-erros', title: 'Jogo dos sete erros', original: 'Play "Spot the Difference"', what: 'Fotografe um espaço, mude alguns itens de lugar e deixe as pessoas descobrirem o que mudou.', duration: 'Alguns minutos', materials: ['câmera ou smartphone'], setting: 'Escritório', benefit: 'Diversão em grupo e conexão entre as pessoas.' },
  { id: 'e19', slug: 'brainstorm-do-alfabeto', title: 'Brainstorm do alfabeto', original: 'Alphabet Brainstorm', what: 'Escolha um tema e uma letra aleatória e crie, rapidamente, palavras que combinem.', materials: [], optionalMaterials: ['gerador de letras online'], setting: 'Escritório', benefit: 'Estimula a criatividade e prepara o cérebro, segundo a fonte.' },
];

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export type EnergizerFilters = { query?: string; noMaterials?: boolean; withDuration?: boolean; online?: boolean };

export function filterEnergizers(list: Energizer[], f: EnergizerFilters) {
  const q = f.query ? norm(f.query) : '';
  return list.filter((e) => {
    if (f.noMaterials && e.materials.length > 0) return false;
    if (f.withDuration && !e.duration) return false;
    if (f.online && !(e.setting ?? '').toLowerCase().includes('online')) return false;
    if (q && !norm(`${e.title} ${e.what} ${e.materials.join(' ')}`).includes(q)) return false;
    return true;
  });
}
