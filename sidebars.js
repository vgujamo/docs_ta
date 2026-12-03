// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  sgvSidebar: [
    {type: 'category', label: 'SGV', 
      items: ['sgv/index']}, 
    {type: 'category', label: 'Visto',
      items: ['sgv/visto/conceitos-importantes'],
    },
    {type: 'category', label: 'Lote',
      items: ['sgv/lote/operacoes-com-lote'],
    },
    {type: 'category', label: 'Processo',
      items: ['sgv/processo/operacoes-com-processos'],
    },
    {type: 'category', label: 'Entidade',
      items: ['sgv/entidade/operacoes-com-entidades'],
    },
    {type: 'category', label: 'Funcionário',
      items: ['sgv/funcionario/operacoes-com-funcionarios'],
    },
    {type: 'category',
      label: 'Saída',
      items: ['sgv/saida/operacoes-de-saida'],
    },
  ],
  
  sgdSidebar: [
    {type: 'category', label: 'SGD', 
      items: ['sgd/index']},
      {type: 'category', label: 'Documentos',
        items: ['sgd/documentos/operacoes-com-documentos'],
      },
      
    ],

  sapSidebar: [{type: 'category', label: 'SAP', items: ['sap/index']}],

  etaSidebar: [{type: 'category', label: 'eTA', items: ['eta/index']}],
};

export default sidebars;
