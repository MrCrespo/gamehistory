import { useRef, useState } from "react";

// Substitui o showToast() do script.js: em vez de criar um <div> na mão,
// guardamos a mensagem em estado e o componente <Toast /> a exibe.
export function useToast() {
  const [mensagem, setMensagem] = useState("");
  const timer = useRef(null);

  const mostrar = (texto) => {
    setMensagem(texto);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMensagem(""), 3000);
  };

  return { mensagem, mostrar };
}
