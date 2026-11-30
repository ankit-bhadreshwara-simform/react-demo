// Component: plain JSX, no state or props
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>Mini Store · A practice project built with React and Vite.</p>
        <p>
          Product data from{" "}
          <a href="https://dummyjson.com" target="_blank" rel="noreferrer">
            DummyJSON
          </a>
          . No real orders are placed.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
