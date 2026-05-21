import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      <main style={{ minHeight: '80vh', padding: '2rem 0' }}>{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
