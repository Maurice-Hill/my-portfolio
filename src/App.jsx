import './App.css';
function App() {
  return (

        <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route
            path="/projects/:projectId"
            element={<ProjectDetail />}
          />
            <Route path="/contact" element={<Contact />}/>
        </Routes>
      </main>

      <Footer />
    </>


  );
}

export default App

