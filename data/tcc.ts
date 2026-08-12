// =============================================================
//  TRABALHO DE CONCLUSÃO DE CURSO
//
//  Conteúdo da seção "TCC". Os números vêm da bateria de testes
//  documentada em docs/argumentacao.md do repositório do monolito.
//
//  ATENÇÃO: a hipótese central do trabalho (microsserviços superam
//  o monolito sob alta carga) ainda NÃO foi comprovada — só o
//  monolito foi medido até aqui. Os textos abaixo refletem isso de
//  propósito. Ao atualizar, mantenha a honestidade do status.
// =============================================================

export const tcc = {
  titulo:
    "Benchmarking de Persistência Poliglota em Prontuários Eletrônicos",
  subtitulo:
    "Desempenho de arquiteturas monolíticas e de microsserviços no acesso a prontuários em situações de emergência",

  instituicao: "Centro Universitário UniFacens",
  curso: "Engenharia da Computação",
  orientador: "Prof. Marco Antonio Montebello Junior",
  periodo: "2026",
  status: "Em andamento",

  // TODO: descrever aqui o SEU papel específico no trabalho.
  // Os commits mostram 49 de 85 sob seu e-mail, mas número não é
  // história: diga o que você tocou (módulos do backend? os testes
  // de carga com k6? a observabilidade? a modelagem poliglota?).
  papel: "",

  problema:
    "Em uma emergência médica, o tempo de acesso ao prontuário do paciente é parte do atendimento. Sob pico de demanda, sistemas de saúde mal dimensionados degradam justamente quando são mais necessários.",

  objetivo:
    "Construir o mesmo sistema de Prontuário Eletrônico do Paciente em duas arquiteturas diferentes e submeter as duas à mesma bateria de carga, sob os mesmos limites de hardware — para medir, e não supor, qual sustenta melhor um pico de emergência.",

  // O ponto central: são duas implementações do mesmo sistema, em
  // estágios diferentes de desenvolvimento.
  arquiteturas: [
    {
      nome: "Monolito poliglota",
      status: "Medido",
      medido: true,
      descricao:
        "Aplicação NestJS única, falando com bancos especializados: PostgreSQL para triagem, pacientes e auditoria (ACID e conformidade LGPD), MongoDB para laudos e histórico clínico (schema flexível).",
      stack: ["NestJS", "TypeScript", "PostgreSQL", "MongoDB", "TypeORM"],
      repo: "https://github.com/leorossiio/tcc-pep-backend-monolito",
      color: "#c67139",
      textColor: "#f5ead8",
    },
    {
      nome: "Microsserviços",
      status: "Em construção",
      medido: false,
      descricao:
        "Os mesmos domínios separados em serviços independentes, cada um com seu próprio pool de dados — a hipótese é que isso contenha o raio de explosão que medimos no monolito. A bateria de testes ainda não foi executada aqui.",
      stack: ["NestJS", "PostgreSQL", "MongoDB", "Docker"],
      repo: "https://github.com/leorossiio/tcc-pep-backend-microsservicos",
      color: "#7a8a5e",
      textColor: "#f5ead8",
    },
  ],

  // Como a carga foi aplicada (k6), igual para as duas arquiteturas.
  metodologia:
    "Cada usuário virtual simula um profissional operando o prontuário, executando cinco operações que cruzam os dois bancos. O ambiente é conteinerizado com limites estritos (2 vCPU e 1 GB para a aplicação, 1 vCPU e 1 GB por banco, máximo de 100 conexões no PostgreSQL) e o banco é recriado a cada execução — a única variável entre as rodadas é a concorrência.",

  cenarios: [
    { nome: "Normal", vus: "30 VUs", slo: "p95 < 800 ms" },
    { nome: "Dia corrido", vus: "100 VUs", slo: "p95 < 1200 ms" },
    { nome: "Emergência", vus: "250 VUs", slo: "p95 < 3000 ms" },
  ],

  // Resultados do monolito. Fonte: docs/argumentacao.md, seção 3.
  resultados: {
    arquitetura: "Monolito",
    colunas: ["30 VUs", "100 VUs", "250 VUs"],
    linhas: [
      { metrica: "Latência p95 (geral)", valores: ["17,7 ms", "370,2 ms", "3.214 ms"], destaque: true },
      { metrica: "Throughput", valores: ["25,5 req/s", "78,1 req/s", "96,3 req/s"] },
      { metrica: "Dentro do SLO", valores: ["100 %", "99,9 %", "74,4 %"] },
      { metrica: "Erros HTTP", valores: ["0 %", "0 %", "0 %"] },
    ],
  },

  achadoTitulo: "Uma leitura barata pagou a conta de uma escrita cara",
  achado:
    "A 250 usuários simultâneos, a operação mais lenta do sistema não foi a escrita pesada — foi uma leitura, que chegou a 5.146 ms de p95, mais que os 3.036 ms da escrita dupla. Como todos os fluxos dividem o mesmo pool de conexões e o mesmo event loop, a escrita cara sequestra a infraestrutura e derruba por arrasto operações que, sozinhas, teriam recursos de sobra. É o acoplamento de recursos do monolito, medido em vez de argumentado.",

  observacoes: [
    "O sistema não caiu em nenhum cenário: a taxa de erro ficou em 0 %. Ele degrada por lentidão, não por falha.",
    "Entre 100 e 250 usuários o throughput subiu só 23 %, enquanto a carga cresceu 150 % — o joelho da curva está nessa faixa.",
    "Os números são um limite inferior: o banco parte enxuto a cada rodada, então um prontuário de produção seria mais lento.",
  ],

  pendencia:
    "A comparação ainda não está fechada. Falta rodar a mesma bateria contra os microsserviços, com os mesmos limites de hardware e operações equivalentes, para então consolidar os dois conjuntos de resultados.",

  ods: [
    { numero: "3", nome: "Saúde e bem-estar" },
    { numero: "9", nome: "Indústria, inovação e infraestrutura" },
  ],

  equipe: [
    { nome: "Leonardo Rossi de Oliveira", papel: "Líder" },
    { nome: "Guilherme Massayuki Yokoda de Moraes", papel: "" },
    { nome: "Felipe Rusig de Paiva", papel: "" },
  ],
};
