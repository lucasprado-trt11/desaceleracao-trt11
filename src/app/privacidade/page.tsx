import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { Notice } from '@/components/ui/primitives';
import { PrivacyDataControls } from '@/components/account/PrivacyDataControls';

export const metadata: Metadata = { title: 'Privacidade' };

export default function Privacidade() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Privacidade" title="Seus dados, sob o seu controle" lead="Coletamos o mínimo. O que você escreve para si continua sendo só seu." />
      <div className="pg-prose">
        <h2>Descarregar a mente</h2>
        <ul>
          <li>Por padrão, nada é salvo: o texto some ao sair da página.</li>
          <li>Se você escolher “Salvar neste dispositivo”, o texto fica apenas neste navegador (armazenamento local) até você apagar.</li>
          <li>Nunca é enviado a IA, a APIs externas, a logs ou a ferramentas de análise; não há análise de sentimentos nem perfil individual; não é usado em avaliações de desempenho.</li>
        </ul>
        <h2>O que fica no seu navegador</h2>
        <ul>
          <li>Preferências de acessibilidade, itens salvos, autorização do mapa e reservas simuladas da Sala.</li>
          <li>Tudo isso pode ser apagado a qualquer momento, logo abaixo.</li>
        </ul>
        <h2>Mapa</h2>
        <p>O mapa é do Google Maps. O seu navegador só se conecta ao Google depois que você toca em “Ativar o mapa”; essa autorização fica neste navegador e pode ser apagada abaixo. O portal não pede a sua localização.</p>
        <h2>Métricas</h2>
        <p>Nesta versão não há rastreamento. Quando houver, a medição será mínima e anonimizada (páginas vistas, uso agregado de práticas e filtros), previamente aprovada, e jamais incluirá o conteúdo do descarregar a mente, dados sensíveis ou dados de saúde individualizados.</p>
        <h2>Links externos</h2>
        <p>Fichas de lugares e de práticas têm links para Google Maps, Instagram e para as fontes. Ao abri-los, valem as regras de privacidade desses sites.</p>
      </div>
      <Notice tone="warning" title="Política em elaboração">
        Controlador dos dados, prazos de retenção e canal do encarregado (LGPD) dependem de definição institucional e constam na lista de pendências do projeto.
      </Notice>
      <PrivacyDataControls />
    </div>
  );
}
