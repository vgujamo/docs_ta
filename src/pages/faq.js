import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

const systems = [
  {name: 'SGV', href: '/docs/sgv/perguntas-frequentes'},
  {name: 'SGD', href: '/docs/sgd/perguntas-frequentes'},
  {name: 'SAP', href: '/docs/sap/perguntas-frequentes'},
  {name: 'eTA', href: '/docs/eta/perguntas-frequentes'},
];

export default function FaqPage() {
  return (
    <Layout title="Perguntas frequentes" description="Perguntas frequentes sobre os sistemas do Tribunal Administrativo.">
      <main className="container margin-vert--lg">
        <h1>Perguntas frequentes</h1>
        <p>Escolha o sistema para consultar as perguntas frequentes correspondentes.</p>
        <ul>
          {systems.map(({name, href}) => (
            <li key={name}><Link to={href}>Perguntas frequentes do {name}</Link></li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
