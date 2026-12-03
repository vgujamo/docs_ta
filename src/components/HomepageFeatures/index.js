import React, { useState } from 'react';
import styles from './styles.module.css';
import Link from "@docusaurus/Link";

const FeatureList = [
    {
        title: 'O que é o TA-Docs?',
        Image: require('@site/static/img/Logo_TA.jpg').default,
        description: (
            <>
                O <b>TA-Docs</b> é um repositório de manuais dos sistemas do <b>Tribunal Administrativo (TA)</b>,
                tais como <b>SGV, SGD, SAP</b>, entre outros. Ele serve para facilitar o uso das funcionalidades
                das aplicações e esclarecer dúvidas dos usuários.
            </>
        ),
    },
];

const systems = [
    {

        id: '/sgv',
        title: 'SGV',
        summary: 'Sistema de Gestão de Visto',
        details: 'Permite a gestão eficiente dos processos de votação e acompanhamento no TA.',
    },
    {
        id: '/sgd',
        title: 'SGD',
        summary: 'Sistema de Gestão Documental',
        details: 'Gerencia e arquiva documentos administrativos com segurança e rastreabilidade.',
    },
    {
        id: '/eta',
        title: 'eTA',
        summary: 'Sistema de Tramitação de Processos',
        details: 'Facilita a tramitação eletrônica de processos e comunicações internas.',
    },
    {
        id: '/sap',
        title: 'SAP',
        summary: 'Sistema de Apoio Processual',
        details: 'Centraliza as informações de processos administrativos e recursos humanos.',
    },
];

function InfoCard({id, title, summary, details }) {
    const [expanded, setExpanded] = useState(false);

    const toggleDetails = () => {
        setExpanded((prev) => !prev);
    };

    return (
        <div className="col-12 col-md-6 col-xl-3 mb-4">
            <div className="w-100">
            <div className="card h-100">
                    <div className="card-body">
                        <h5 className="card-title">{title}</h5>
                        <p className="card-text">{summary}</p>
                        <button
                            onClick={toggleDetails}
                            className="btn btn-sm btn-outline-secondary mt-auto">
                            <b>
                                <i className={`bi ${expanded ? 'bi-eye-slash' : 'bi-eye'} me-1`}></i>
                                {expanded ? 'Ocultar Detalhes' : 'Ver Detalhes'}
                            </b>
                        </button>

                        {expanded && (
                            <div className="mt-3 text-start">
                                <p>{details}</p>
                                <p></p>
                            </div>
                        )}

                        <p><Link to={id} className="">Visitar</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Feature({Image, title, description}) {
    return (
        <>
            <div className="row align-items-center mb-5">
                <div className="col-12 col-md-6">
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>
                <div className="col-12 col-md-6 text-center">
                    <img
                        src={Image}
                        className={styles.featureImage}
                        alt="Logótipo do Tribunal Administrativo"
                    />
                </div>
            </div>

            <div className="row justify-content-center">

                {systems.map(({id, title, summary, details}) => (
                    <InfoCard
                        key={id}
                        id = {id}
                        title={title}
                        summary={summary}
                        details={details}
                    />
                ))}
            </div>
        </>
    );
}

export default function HomepageFeatures() {
    return (
        <section className={styles.features}>
            <div className="container">
                {FeatureList.map((props, idx) => (
                    <Feature key={idx} {...props} />
                ))}
            </div>
        </section>
    );
}
