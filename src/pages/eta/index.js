import React from 'react';
import SystemLandingPage from '@site/src/components/SystemLandingPage';

export default function EtaPage() {
  return (
    <SystemLandingPage
      acronym="eTA"
      title="Sistema de Tramitação de Processos"
      description="O eTA facilita a tramitação eletrónica de processos e comunicações internas."
      applicationUrl="http://eta.ta.gov.mz/?a=login&f=index"
      documentationUrl="https://etcdf-doc.tc.df.gov.br/etcdf/manual"
    />
  );
}
