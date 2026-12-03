import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

export default function SgvPage() {
  return (
    <Layout title="Sistema de Gestão do Visto">
      <header className="hero hero--primary">
        <div className="container text-center">
          <h1 className="hero__title">Sistema de Gestão do Visto (SGV)</h1>
          <p className="hero__subtitle">Documentação e informações do sistema</p>
          <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-center gap-2">
          <Link className="button button--secondary button--lg" to="/docs/sgv">
            <i className="bi bi-book me-2" aria-hidden="true" />
            Consultar documentação
          </Link>
          <Link className="button button--secondary button--lg" to="/docs/sgv/normativos">
            <i className="bi bi-journal-text me-2" aria-hidden="true" />
            Normativos
          </Link>
          <Link className="button button--secondary button--lg" to="/docs/sgv/perguntas-frequentes">
            <i className="bi bi-question-circle me-2" aria-hidden="true" />
            Perguntas frequentes
          </Link>
          </div>
        </div>
      </header>

      <main className="container margin-vert--lg text-center">
        <p>
          O <strong>Sistema de Gestão do Visto (SGV)</strong> apoia a tramitação
          processual do visto no Tribunal Administrativo.
        </p>
        <dl>
          <dt>Acesso</dt>
          <dd><a href="https://visto.ta.gov.mz/login/auth">Abrir o SGV</a></dd>
          <dt>Utilização</dt>
          <dd>Interna</dd>
          <dt>Lançamento</dt>
          <dd>2018</dd>
          <dt>Gestor</dt>
          <dd>Tribunal Administrativo</dd>
        </dl>
      </main>
    </Layout>
  );
}
