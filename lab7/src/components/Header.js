import React from "react";

// Функціональний компонент: ПІБ автора (тег H2) приходить через props
function Header(props) {
  return (
    <header>
      <h2 id="fullName">{props.fullName}</h2>
    </header>
  );
}

export default Header;
