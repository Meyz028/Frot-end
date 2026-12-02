import React from "react";

// Функціональний компонент: фото міста з гіперпосиланням на сайт міста.
// Розмір і наявність зображення керуються через props.
function Image(props) {
  if (!props.visible) {
    return <p id="imageRemoved">Зображення видалено</p>;
  }
  return (
    <a href={props.link} target="_blank" rel="noreferrer">
      <img id="cityImage" src={props.src} alt={props.alt} width={props.width} />
    </a>
  );
}

export default Image;
