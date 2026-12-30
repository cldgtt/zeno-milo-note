# Zeno e Milo e la partita delle note

Gioco didattico per imparare a leggere le note sul pentagramma in chiave di violino, di basso o entrambe. La palla è una semibreve: tocca il tasto giusto sulla tastiera e il personaggio la rimanda indietro.

- **Sport:** tennis, ping pong, calcio, hockey su ghiaccio
- **Personaggi:** Zeno e Milo, ciascuno in sei versioni: Normale, Robo, Gommi, Magma, Abisso, più GattoZeno e TanukiMilo
- **Chiave:** violino, basso, oppure entrambe sul doppio pentagramma
- **Note:** solo righe, solo spazi, righe e spazi, oppure tutte quelle della tastiera, tagli addizionali compresi
- **Tastiera:** 1 ottava (conta il nome) o intera (conta anche l'ottava): 2 ottave, 4 con entrambe le chiavi

Funziona anche senza connessione dopo la prima apertura.

## Mettere il gioco online con GitHub Pages

1. Su GitHub crea un nuovo repository pubblico, per esempio `partita-delle-note`.
2. Scegli **Add file → Upload files** e trascina **il contenuto** di questa cartella (non la cartella stessa): `index.html` deve trovarsi nella pagina principale del repository. Premi **Commit changes**.
3. Vai in **Settings → Pages**. In **Source** scegli **Deploy from a branch**, poi il ramo `main` e la cartella `/ (root)`. Premi **Save**.
4. Dopo un minuto o due il gioco è su `https://TUO-NOME.github.io/partita-delle-note/`.

## Installarlo

- **Chrome su computer:** apri l'indirizzo e premi il pulsante **Installa** nel gioco, oppure l'icona di installazione nella barra degli indirizzi.
- **Chrome su Android:** pulsante **Installa** nel gioco, oppure menu ⋮ → **Aggiungi a schermata Home**.
- **iPad e iPhone:** in Safari, **Condividi → Aggiungi alla schermata Home**.

Aprendo `index.html` con un doppio clic il gioco funziona, ma non si può installare: serve un indirizzo `https://` (o `localhost`).

Per provarlo sul computer: `python3 -m http.server` in questa cartella, poi apri `http://localhost:8000`.

## Aggiornare il gioco

Carica i file modificati e aumenta il numero di `VERSIONE` in `sw.js` (per esempio `v11` → `v12`), così tutti ricevono la nuova versione.

## File

| File | Contenuto |
| --- | --- |
| `index.html` | Tutto il gioco: grafica, suoni e regole |
| `manifest.webmanifest` | Nome, icone e colori dell'app |
| `sw.js` | Funzionamento senza connessione |
| `icons/`, `fonts/` | Icone e caratteri |

## Caratteri

Nunito, Press Start 2P e le sagome musicali di Bravura sono distribuiti con licenza SIL Open Font License; i testi sono in `fonts/`.
