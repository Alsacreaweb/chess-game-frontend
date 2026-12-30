import { useContext, useEffect } from "react";
import { PlayingContext } from "../Context";
import MainLayout from "../layouts/MainLayout";
import Button from "../components/Button";
import { useBeforeUnload } from "../hooks/useBeforeUnload";
import copyData from "../utils/copyData";

export default function WaitPlayer() {
  const {
    gameId,
    player1,
    setPlayer2,
    colorPlayer1,
    colorPlayer2,
    toast,
    socketConnected,
    socketEmit,
    socketOn,
    socketOff,
    machineSend,
    setColorThisPlayer,
    updateUrlWithParams,
  } = useContext(PlayingContext);

  useBeforeUnload(
    "Vous êtes en attente d'un joueur, voulez-vous vraiment quitter la page ?"
  );

  const handleCopyLink = () => {
    const baseUrl = new URL(import.meta.env.BASE_URL, window.location.href);
    baseUrl.searchParams.set("gameId", gameId);
    copyData(baseUrl.toString(), toast);
  };

  const handleExit = () => {
    updateUrlWithParams();
    fetch(`${import.meta.env.VITE_API_URL}/v1/exitGame`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        gameId: gameId,
      }),
    });
    machineSend("DefineStartModePlayGame");
  };

  // Le serveur oublie la partie si la connexion est coupée (téléphone en veille...) :
  // on la lui rappelle toutes les 10 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      socketEmit("createGame", { gameId, player1, colorPlayer1, colorPlayer2 });
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onGameUpdated = (data) => {
      if (data.player2) {
        setPlayer2(data.player2);
        setColorThisPlayer(colorPlayer1);
        machineSend({
          type: "Playing",
          gameId,
          player1,
          colorPlayer1,
          player2: data.player2,
          colorPlayer2,
        });
      }
    };

    socketOn("gameUpdated", onGameUpdated);
    return () => socketOff("gameUpdated", onGameUpdated);
  }, [
    gameId,
    player1,
    colorPlayer1,
    colorPlayer2,
    machineSend,
    socketOn,
    socketOff,
    setPlayer2,
    setColorThisPlayer,
  ]);

  return (
    <MainLayout className="flex-col gap-4 text-center">
      <p className="text-center text-xl">
        Bienvenue <span className="font-600">{player1}</span>
      </p>
      <p className="text-center text-xl">
        Veuillez trouver ci-dessous le lien de connexion ainsi que l'identifiant
        de votre partie à partager à votre adversaire
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={handleCopyLink} disabled={!socketConnected}>
          Copier le lien de connexion
        </Button>
        <Button onClick={() => handleExit()}>Quitter</Button>
        <p className="w-full">ID de connexion : {gameId}</p>
      </div>
      <div className="flex flex-col justify-center items-center gap-4">
        <p>
          Veuillez patienter pendant que votre adversaire se connecte à votre
          partie
        </p>
      </div>
    </MainLayout>
  );
}
