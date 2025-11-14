import React from 'react';

const Preloader = () => {
  // A lógica para esconder o preloader será tratada no App.jsx ou em um hook global,
  // mas o componente em si é a estrutura HTML/CSS.
  return (
    <div className="preloader">
      <div className="preloader-icon">
        <i className="fas fa-key fa-spin"></i>
      </div>
    </div>
  );
};

export default Preloader;
