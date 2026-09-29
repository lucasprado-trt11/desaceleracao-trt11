# Integrações futuras

Todas as integrações reais estão fora do MVP. As interfaces ficam em `src/lib/adapters.ts`; as telas só falam com essas interfaces. Para integrar, implemente a interface e troque a instância exportada.

| Necessidade | Interface | Hoje | Depende de |
|---|---|---|---|
| Login institucional (SSO) | `AuthAdapter` | `getUser()` retorna `null` | Provedor (OIDC/SAML), perfis e permissões |
| Reserva de ambientes | `BookingService` | Implementação em `localStorage` | Sistema interno de reservas; regras e capacidade da Sala |
| Calendário corporativo | `CalendarAdapter` | Lança erro; usa-se o download `.ics` | Outlook/Exchange/Microsoft 365 |
| E-mail institucional | `MailAdapter` | Lança erro | Serviço de e-mail e modelos |
| Confirmação por QR Code | `CheckInAdapter` | Retorna `false` | Definição do fluxo de presença |
| Analytics | `AnalyticsAdapter` | Sem operação | Ferramenta aprovada e regras de anonimização; **nunca** enviar conteúdo do descarregar a mente |
| Mapa | `MapEmbed` (`components/map`) | iframe do Google Maps por termo de busca | Fonte oficial de coordenadas/endereços, se pinos forem desejados (MapLibre/Leaflet) |
| Eventos | `agendaPrograms` (`data/programs.ts`) | Registros da planilha, sem datas | Fonte oficial de eventos e modelo de inscrição |
| Lugares e práticas gratuitas | `data/source/*.csv` → `npm run data` | Planilhas | Processo de curadoria e atualização |
| Conteúdos | `data/contents.ts` | Lista local | CMS institucional |
| Salvar na minha área | `PrivacyChoice` (`account`) | Desabilitado | Autenticação, consentimento e política de retenção |

Regras que valem para qualquer integração: nada de credenciais no repositório (use variáveis de ambiente — ver `.env.example`), nenhum dado de bem-estar individual em relatórios, e o texto do descarregar a mente nunca trafega para serviços externos.
