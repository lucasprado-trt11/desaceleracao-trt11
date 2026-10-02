import Link from 'next/link';
import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { AccessibilityMenu } from '@/components/layout/AccessibilityMenu';
import { Notice } from '@/components/ui/primitives';

export const metadata: Metadata = { title: 'Acessibilidade' };

export default function Acessibilidade() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Acessibilidade" title="Feito para todas as pessoas" lead="A meta é o nível AA das diretrizes WCAG 2.2. Aqui estão os recursos disponíveis e o que ainda falta." />
      <div className="pg-grid2" style={{ alignItems: 'start' }}>
        <div className="pg-prose">
          <h2>Recursos disponíveis</h2>
          <ul>
            <li>Navegação completa por teclado, com foco visível e link “Pular para o conteúdo”.</li>
            <li>Tamanho do texto ajustável (de 87,5% a 150%), modo escuro e modo de alto contraste.</li>
            <li>Botão global para reduzir animações, que também respeita a preferência do sistema.</li>
            <li>Sons desligados por padrão; nenhum áudio ou vídeo inicia sozinho.</li>
            <li>Toda prática funciona em texto, sem áudio e sem depender de animação; o áudio só toca quando você aperta o play.</li>
            <li>Organizar cartões funciona por arrastar, por botões e por teclas (1 a 4).</li>
            <li>Jogos sem pontuação, ranking, tempo estressante ou punição por errar.</li>
            <li>Formulários com rótulos, dicas e erros descritos em texto.</li>
            <li>Funciona a partir de 360 px de largura e com zoom de 200%.</li>
          </ul>
          <h2>Atalhos de teclado</h2>
          <ul>
            <li><kbd>Tab</kbd> e <kbd>Shift</kbd>+<kbd>Tab</kbd>: navegar entre elementos.</li>
            <li><kbd>Enter</kbd> ou <kbd>Espaço</kbd>: ativar botões e escolhas.</li>
            <li><kbd>Esc</kbd>: fechar o menu de acessibilidade e a busca.</li>
            <li><kbd>1</kbd> a <kbd>4</kbd>: mover o cartão em foco entre as colunas do organizador.</li>
          </ul>
          <h2>Limitações conhecidas</h2>
          <ul>
            <li>Não há vídeos. As narrações em áudio são de voz neural sintética em português, com música suave de fundo, e sempre têm transcrição. Legendas e conteúdo em Libras dependem de produção institucional.</li>
            <li>O mapa é do Google Maps, incorporado depois da sua autorização; cada lugar também tem ficha em texto e link para abrir o mapa em outra aba.</li>
            <li>Ainda não houve validação com pessoas usuárias nem auditoria completa com leitores de tela.</li>
          </ul>
          <Notice tone="info" title="Encontrou uma barreira?">
            Conte pelo <Link className="dz-link" href="/contato">formulário de contato</Link>. Descreva a página, o que tentou fazer e a tecnologia assistiva que usa.
          </Notice>
        </div>
        <div>
          <p className="dz-label" style={{ marginBottom: 12 }}>Ajuste agora</p>
          <AccessibilityMenu />
        </div>
      </div>
    </div>
  );
}
