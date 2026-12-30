## Definition de la machine et de ses états

```mermaid
flowchart TD
A[DefineStartModePlayGame]
A --> B[InputPlayerName]
A --> C[InputGameID]
B --> D[WaitingEnemy]
D --> E[Playing]
C --> E

E --> F[PlayingYourTurn]
E --> G[PlayingNotYourTurn]

F --> H[ProposeADraw]
G --> H
H --> I[Draw]

F --> J[GiveUp]
G --> J
H --> J
F --> K[Victory]
G --> K
H --> K
```

## Variables d'environnement

À mettre dans un fichier `.env` :

- `VITE_API_URL` : adresse HTTP du serveur (ex: http://localhost:8000)
- `VITE_WS_URL` : adresse WebSocket du serveur (ex: ws://localhost:8000)

Le jeu peut être servi à n'importe quelle adresse : `npm run build -- --base=/mon-dossier/`
