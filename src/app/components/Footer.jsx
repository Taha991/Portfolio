import React from "react";

const Footer = () => {
  return (
    <footer className="footer border z-10 border-t-[#33353F] border-l-transparent border-r-transparent text-white">
      <div className="container p-12 flex justify-between">
        <span>Taha Mohamed</span>
        <p className="text-slate-600">© {new Date().getFullYear()} Taha Mohamed</p>
      </div>
    </footer>
  );
};

export default Footer;
