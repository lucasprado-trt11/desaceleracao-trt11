import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { Notice } from '@/components/ui/primitives';

export const metadata: Metadata = { title: 'Contato' };

export default function Contato() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Contato" title="Fale com a equipe" lead="Dúvidas, correções de informações e relatos de barreiras de acessibilidade." />
      <div className="pg-stack" style={{ maxWidth: 720 }}>
        <Notice tone="info" title="Canal oficial ainda não definido">
          O e-mail ou formulário oficial do projeto depende de definição do TRT11 e não foi informado. Por isso, esta página não tem um formulário de envio: um formulário que não entrega a mensagem seria enganoso.
        </Notice>
        <Notice tone="health">
          Este portal não é canal de atendimento em saúde. Se precisar de apoio, procure os serviços adequados; em emergência, ligue para o SAMU (192).
        </Notice>
        <div className="pg-prose">
          <h2>Para corrigir uma informação de lugar ou de prática</h2>
          <p>Cada ficha de lugar e de prática mostra a fonte usada e o status de verificação. Use a fonte para conferir a informação atualizada e informe a equipe do projeto quando o canal for divulgado.</p>
        </div>
      </div>
    </div>
  );
}
