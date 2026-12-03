import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

export default function SystemLandingPage({title, acronym, description, applicationUrl, documentationUrl}) {
  return (
    <Layout title={`${title} (${acronym})`}>
      <header className="hero hero--primary">
        <div className="container text-center">
          <h1 className="hero__title">{title} ({acronym})</h1>
          <p className="hero__subtitle">Documentação e informações do sistema</p>
          <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-center gap-2">
          {documentationUrl ? (
            <a className="button button--secondary button--lg" href={documentationUrl}>
              <i className="bi bi-book me-2" aria-hidden="true" />
              Consultar documentação
            </a>
          ) : (
            <Link className="button button--secondary button--lg" to={`/docs/${acronym.toLowerCase()}`}>
            <i className="bi bi-book me-2" aria-hidden="true" />
            Consultar documentação
            </Link>
          )}
          <Link className="button button--secondary button--lg" to={`/docs/${acronym.toLowerCase()}/normativos`}>
            <i className="bi bi-journal-text me-2" aria-hidden="true" />
            Normativos
          </Link>
          <Link className="button button--secondary button--lg" to={`/docs/${acronym.toLowerCase()}/perguntas-frequentes`}>
            <i className="bi bi-question-circle me-2" aria-hidden="true" />
            Perguntas frequentes
          </Link>
          </div>
        </div>
      </header>

      <main className="container margin-vert--lg text-center">
        <p>{description}</p>
        {applicationUrl && (
          <p><a href={applicationUrl}>Abrir o sistema</a></p>
        )}
      </main>
    </Layout>
  );
}
