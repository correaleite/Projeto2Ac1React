'use client';
import { useState } from 'react';
import Farol from './index'

export default function Home() {
  const [corAtiva, setCorAtiva] = useState(0);
  const [comecou, setComecou] = useState(false);
    const [pontoPlayer1, setPlayerPonto1] = useState(0); 
  const [pontoPlayer2, setPlayerPonto2] = useState(0); 



  const trocaCor = () => {
    if (!comecou) {
      setComecou(true);
      let passo = 1;
      const iniciarSequencia = () => {
        setCorAtiva(passo);
        passo++;
        if (passo <= 6) {
          setTimeout(iniciarSequencia, 1000); 
        } else {
          setTimeout(() => {
            setCorAtiva(0);
            setComecou(false); 
          }, 1000); 
        }
      };
      iniciarSequencia(); 
    }
  };

   const clickPlayer = (player) => {
    if (corAtiva === 3) { 
      if (player === 1) {
        setPlayerPonto1(pontoPlayer1 + 1);
      } else {
        setPlayerPonto2(pontoPlayer2 + 1);
      }
      setCorAtiva(0);
      setComecou(false); 
    }
  };

 
  const farolStates = [
    { corVermelha: corAtiva === 1 ? "active" : "inactive",  corAmarela: corAtiva === 2 ? "active" : "inactive", corVerde: corAtiva === 3 ? "active" : "inactive" }
   
  ];

  return (
    <main>
      <div>
        <h1>Largada!!</h1>
        <button onClick={trocaCor} disabled={comecou}>
          Iniciar
        </button>
      </div>
      <div>
        {farolStates.map((state, index) => (
          <Farol key={index} {...state} />
        ))}
      </div>

      {corAtiva === 3 && (
        <h1 >GO!</h1>
      )}


  <div style={{ marginTop: '40px' }}>
        <h2>Placar</h2>
        <p>Jogador 1: {pontoPlayer1}</p>
        <p>Jogador 2: {pontoPlayer2}</p>
      </div>
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <button 
          onClick={() => clickPlayer(1)} 
          disabled={corAtiva !== 3}
        >
          Jogador 1 Clicar
        </button>
        <button 
          onClick={() => clickPlayer(2)} 
          disabled={corAtiva !== 3}
        >
          Jogador 2 Clicar
        </button>
      </div>
    </main>
  );
}