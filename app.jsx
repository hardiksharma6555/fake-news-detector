// App — top-level composition
const { useState: _useState } = React;

function App() {
  useReveal();
  const [modal, setModal] = _useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Modalities />
        <Pipeline />
        <Anatomy />
        <Comparison />
        <ExamplesGallery />
        <UseCases />
        <Sources />
        <StatsStrip />
        <Testimonials />
        <Methodology />
        <ApiSection />
        <ComplianceStrip />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingVerify onClick={() => setModal(true)} />
      <VerifyModal open={modal} onClose={() => setModal(false)} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
