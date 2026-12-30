import React, { useContext, useEffect } from "react";
import { PlayingContext } from "./Context";
import { useWebSocket } from "./hooks/useWebSocket.js";
import DefineStartModePlayGame from "./views/DefineStartModePlayGame";
import InputPlayerName from "./views/InputPlayerName";
import InputGameId from "./views/InputGameId";
import WaitingEnemy from "./views/WaitingEnemy";
import Playing from "./views/Playing";

function App() {
  const { machineState, socketConnected } = useContext(PlayingContext);

  return (
    <>
      {/* Affiché au bout d'une seconde : inutile si le serveur répond tout de suite */}
      {!socketConnected && (
        <p className="fixed bottom-0 left-0 w-full p-3 text-center bg-gray-800 text-white z-70 animate-fade-in animate-delay-1000 animate-fill-mode-both">
          Connexion au serveur du jeu… Il peut mettre une minute à démarrer,
          merci de patienter.
        </p>
      )}
      {machineState === "DefineStartModePlayGame" && (
        <DefineStartModePlayGame />
      )}
      {machineState === "InputPlayerName" && <InputPlayerName />}
      {machineState === "WaitingEnemy" && <WaitingEnemy />}
      {machineState === "InputGameId" && <InputGameId />}
      {(machineState === "Playing" ||
        machineState === "PlayingYourTurn" ||
        machineState === "PlayingNotYourTurn" ||
        machineState === "ProposeADrawing" ||
        machineState === "GiveUp" ||
        machineState === "Victory" ||
        machineState === "Draw") && <Playing />}
    </>
  );
}

export default App;
