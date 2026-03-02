import pnLogo from "../assets/pn-logo.png"; // adjust path if needed

const Header = ({ batchName }) => {
  return (
    <header id="header">
      <img src={pnLogo} alt="PN Logo" />
      <h1>Students results for {batchName}</h1>
    </header>
  );
};

export default Header;