import Header from './Header.jsx';
import Footer from './Footer.jsx';

function App() {
  return (
    <>
      <Header />

      <main className="container">
        <section>
          <h2>Filters</h2>
        </section>

        <section>
          <h2>List</h2>
        </section>

        <section>
          <h2>Form</h2>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;