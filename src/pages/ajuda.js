import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

export default function AjudaPage() {
  return (
    <Layout title="Ajuda" description="Ajuda para encontrar documentação e suporte dos sistemas.">
      <main className="container margin-vert--lg">
        <h1>Ajuda</h1>
        <p>Selecione um sistema para consultar o manual e as informações de acesso.</p>
        <ul>
          <li><Link to="/docs/sgv">SGV — Sistema de Gestão do Visto</Link></li>
          <li><Link to="/docs/sgd">SGD — Sistema de Gestão Documental</Link></li>
          <li><Link to="/docs/sap">SAP — Sistema de Apoio Processual</Link></li>
          <li><Link to="/docs/eta">eTA — Sistema de Tramitação Eletrónica</Link></li>
        </ul>
        <p>Para obter permissões ou reportar um problema, contacte o responsável pelo sistema ou o suporte interno do Tribunal Administrativo.</p>
      </main>
    </Layout>
  );
}
