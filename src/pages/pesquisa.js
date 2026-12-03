import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

const searchItems = [
  {title: 'Visão geral do SGV', href: '/docs/sgv', text: 'Sistema de Gestão do Visto, tramitação processual, acesso interno, Tribunal Administrativo'},
  {title: 'Manual do SGV', href: '/docs/sgv/manual', text: 'acesso autenticação processos consulta criação tramitação utilizador'},
  {title: 'Normativos do SGV', href: '/docs/sgv/normativos', text: 'normas procedimentos referências aprovadas legislação'},
  {title: 'Perguntas frequentes do SGV', href: '/docs/sgv/perguntas-frequentes', text: 'acesso credenciais permissões gestor suporte'},
  {title: 'Visão geral do SGD', href: '/docs/sgd', text: 'Sistema de Gestão Documental gestão organização arquivo documentos administrativos'},
  {title: 'Manual do SGD', href: '/docs/sgd/manual', text: 'criação classificação encaminhamento pesquisa arquivo documentos'},
  {title: 'Normativos do SGD', href: '/docs/sgd/normativos', text: 'normas procedimentos referências aprovadas legislação'},
  {title: 'Perguntas frequentes do SGD', href: '/docs/sgd/perguntas-frequentes', text: 'acesso endereço permissões instruções tarefas suporte'},
  {title: 'Visão geral do SAP', href: '/docs/sap', text: 'Sistema de Apoio Processual processos administrativos recursos humanos'},
  {title: 'Manual do SAP', href: '/docs/sap/manual', text: 'consulta atualização informações utilizadores acesso autenticação'},
  {title: 'Normativos do SAP', href: '/docs/sap/normativos', text: 'normas procedimentos referências aprovadas legislação'},
  {title: 'Perguntas frequentes do SAP', href: '/docs/sap/perguntas-frequentes', text: 'acesso endereço permissões instruções tarefas suporte'},
  {title: 'Visão geral do eTA', href: '/docs/eta', text: 'Sistema de Tramitação Eletrónica processos comunicações internas'},
  {title: 'Manual do eTA', href: '/docs/eta/manual', text: 'tramitação de processos comunicações perfis permissões etapas'},
  {title: 'Normativos do eTA', href: '/docs/eta/normativos', text: 'normas procedimentos referências aprovadas legislação'},
  {title: 'Perguntas frequentes do eTA', href: '/docs/eta/perguntas-frequentes', text: 'endereço ambiente tarefas manual suporte'},
];

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export default function PesquisaPage() {
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get('q') ?? '');
  }, []);

  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const results = terms.length
    ? searchItems.filter(({title, text}) => {
        const content = normalize(`${title} ${text}`);
        return terms.every((term) => content.includes(term));
      })
    : [];

  return (
    <Layout title="Pesquisa" description="Pesquise na documentação dos sistemas.">
      <main className="container margin-vert--lg">
        <h1>Pesquisa</h1>
        <form action="/pesquisa" method="get" role="search" className="d-flex gap-2 mb-4">
          <input className="form-control" type="search" name="q" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar na documentação" aria-label="Pesquisar na documentação" />
          <button className="button button--primary" type="submit">Pesquisar</button>
        </form>
        {terms.length > 0 && (
          results.length ? (
            <ul>
              {results.map(({title, href}) => <li key={href}><Link to={href}>{title}</Link></li>)}
            </ul>
          ) : <p>Nenhum resultado encontrado para “{query}”.</p>
        )}
      </main>
    </Layout>
  );
}
