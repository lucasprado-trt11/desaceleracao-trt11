import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { Notice } from '@/components/ui/primitives';

export const metadata: Metadata = { title: 'Sobre' };

const READINGS = [
  { href: 'https://forbes.com.br/carreira/2023/07/como-se-desconectar-do-trabalho-sem-culpa/', label: 'Forbes Brasil — Como se desconectar do trabalho sem culpa' },
  { href: 'https://exame.com/carreira/quer-produtividade-de-verdade-aprenda-a-desacelerar-sua-vida/', label: 'Exame — Quer produtividade de verdade? Aprenda a desacelerar sua vida' },
  { href: 'https://viversempressa.com/sobre-a-autora/', label: 'Viver Sem Pressa — Sobre a autora' },
];

export default function Sobre() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Sobre" title="Sobre o Desacelera(AÇÃO)" lead="Um espaço digital do TRT11 para cuidar do ritmo, da mente e do bem-estar." />
      <p className="hm-manifest" style={{ textAlign: 'left', margin: 0, maxWidth: '34ch' }}>
        Desacelerar não é abandonar a ação. É agir com <em>mais presença, clareza e cuidado.</em>
      </p>
      <div className="pg-prose">
        <h2>O que é</h2>
        <p>O Desacelera(AÇÃO) é o portal de bem-estar digital do Tribunal Regional do Trabalho da 11ª Região, voltado a magistradas, magistrados, servidoras, servidores, estagiárias, estagiários e trabalhadoras e trabalhadores terceirizados, em Amazonas e Roraima.</p>
        <p>Ele reúne práticas guiadas de 30 segundos a 15 minutos (várias com narração em áudio), uma ferramenta privada para descarregar a mente, jogos breves, um mapa de lugares reais para desacelerar, a lista de onde praticar de graça, conteúdos e o agendamento da Sala de Bem-Estar.</p>
        <h2>Nossa ideia de desacelerar</h2>
        <p>Desacelerar não significa fazer tudo devagar nem deixar de cumprir o que importa. Significa fazer pausas breves e intencionais, reduzir a sensação de urgência permanente, reorganizar pensamentos e retomar o trabalho com presença. Uma pausa também pode ser uma ação.</p>
        <ul>
          <li>Fazer uma coisa de cada vez, quando possível.</li>
          <li>Combinar limites com clareza: dizer o que é urgente e o que pode esperar.</li>
          <li>Permitir-se o descanso sem culpa: descansar faz parte de trabalhar bem.</li>
          <li>Cuidar do sono, da atenção e das relações, dentro e fora do trabalho.</li>
        </ul>
        <h2>O que este portal não faz</h2>
        <ul>
          <li>Não mede, não pontua e não compara pessoas. Não há ranking, sequências nem metas.</li>
          <li>Não faz diagnóstico, não promete tratamento e não substitui atendimento profissional.</li>
          <li>Não envia o que você escreve a serviços externos nem usa inteligência artificial sobre os seus textos.</li>
        </ul>
      </div>
      <Notice tone="warning" title="O que é real e o que ainda é simulação">
        Os 124 lugares do mapa e os 95 registros de práticas gratuitas vêm de duas planilhas de pesquisa com fonte e status de verificação em cada linha. A Sala de Bem-Estar (locais, horários e regras) ainda é uma simulação, porque o TRT11 não informou esses dados. Marca oficial, canal de contato e revisão de conteúdos de saúde também dependem de validação institucional (<code>docs/VALIDACAO-INSTITUCIONAL.md</code>).
      </Notice>
      <section className="pg-prose" aria-labelledby="leit">
        <h2 id="leit">Leituras que inspiraram os textos</h2>
        <p>Os textos de exemplo foram escritos com palavras próprias, a partir de ideias presentes nestas leituras sobre slow living e desconexão saudável do trabalho:</p>
        <ul>
          {READINGS.map((r) => (
            <li key={r.href}><a href={r.href} target="_blank" rel="noopener noreferrer" className="dz-link">{r.label}</a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
