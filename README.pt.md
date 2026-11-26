# Data Validation & Automation Pipeline — Estudo de caso

🇬🇧 [English](README.md) · 🇧🇷 **Português**

Página de portfólio que apresenta um pipeline de validação de dados que concilia as horas trabalhadas entre uma ferramenta de gestão de projetos e um data warehouse, reduzindo em **70%** o tempo de análise manual.

**Site no ar:** https://smart-validation-hub.lovable.app

![Prévia](docs/capa/capa-pt.png)

## Sobre o projeto

Uma equipe de operações apontava as horas trabalhadas num sistema (ClickUp), enquanto o faturamento e os relatórios dependiam de outro (BigQuery). Toda semana, um analista cruzava as duas fontes à mão: eram **20 a 25 horas por semana**, com risco de erro e atrasos frequentes na folha de pagamento e nos relatórios para clientes.

Eu desenhei e construí um pipeline automatizado que:

1. **Extrai** os apontamentos de horas da API do ClickUp, com gatilhos do Google Apps Script.
2. **Consulta** o BigQuery para buscar as horas de faturamento.
3. **Junta** os dois conjuntos de dados numa planilha estruturada do Google Sheets.
4. **Valida** os dados, marcando as divergências entre os dois sistemas.
5. **Avisa** cada pessoa com apontamento faltando ou errado, por mensagens personalizadas no Slack.

### Resultados

| Indicador | Resultado |
| --- | --- |
| Tempo de análise manual | Redução de 70% |
| Precisão dos dados | 99,2% |
| Comunicação com a equipe | Totalmente automatizada pelo Slack |

### Desafios e decisões técnicas

- Relacionar os IDs dos usuários entre sistemas diferentes (ClickUp e Slack).
- Tratar as inconsistências entre os dados da API e os registros do banco.
- Fazer a validação se adaptar sozinha a novos usuários, sem configuração manual.
- Otimizar a comparação dos dados para reduzir o tempo de processamento.

**Tecnologias do pipeline:** ClickUp API · BigQuery · Google Sheets · Google Apps Script · Slack API · Looker Studio

Código do pipeline: [Darlingcris/data-validation-pipeline](https://github.com/Darlingcris/data-validation-pipeline)

## Sobre este repositório

Este repositório guarda o **site do estudo de caso**, não o pipeline em si. Ele foi construído com IA no [Lovable](https://lovable.dev): eu defini o conteúdo, a estrutura e a direção do design, e a IA gerou o código.

**Tecnologias do site:** React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Framer Motion · Vitest

### Como rodar localmente

```sh
npm install
npm run dev
```

## Contato

- [LinkedIn](https://www.linkedin.com/in/darling-cristiane-56130221a/)
- Currículo: [Português](https://docs.google.com/document/d/1woC4oa9txYHwRTRDCdIdU74ptypXix4ReeBiTEftGV8/edit?usp=drive_link) · [English](https://docs.google.com/document/d/17QqZrBMWDxoaIKt3QiiU0IHxWewsk7h8RUvpcbWnw_E/edit?usp=drive_link) · [Italiano](https://docs.google.com/document/d/1zEX0jjnNwSrtlvIw1HLHi3cBfEpWC8ECTF2vFbE6UrQ/edit?usp=drive_link) · [Español](https://docs.google.com/document/d/13Nj8SQslm9_7KuvcW5uaf3l1oY-3MdLHhcRQbjveuyg/edit?usp=drive_link)
- darlingcristianes@gmail.com — aberta a vagas de Analista de Dados Júnior
