# Firebase Studio

Questo è uno starter NextJS in Firebase Studio.

Per iniziare, dai un'occhiata a `src/app/page.tsx`.

## Pubblicare la Tua Applicazione

Per rendere la tua applicazione pubblica e accessibile tramite un URL, devi distribuirla (in inglese, "deploy") su un servizio di hosting. Questo progetto è già configurato per funzionare perfettamente con Firebase App Hosting.

Il processo non consiste nel copiare i file manualmente. Invece, collegherai il tuo repository di codice (come GitHub) a Firebase.

### Istruzioni Passo-Passo

#### Parte 1: Carica il tuo progetto su un Repository GitHub

Attualmente ti trovi in un ambiente di sviluppo che contiene tutti i file del tuo progetto. Per caricarli su GitHub, hai due opzioni:

**Opzione A: Usare il pulsante "Pubblica" (consigliata)**

In alto nell'interfaccia di Firebase Studio, dovresti vedere un pulsante "Pubblica" o "Commit". Questo pulsante è una scorciatoia per caricare le tue modifiche su un repository di codice.
*   Se non hai ancora collegato il tuo account GitHub, ti chiederà di autenticarti.
*   Una volta autenticato, ti guiderà nella creazione di un nuovo repository o nel collegamento a uno esistente.
*   Questo è il modo più semplice per trasferire il tuo codice su GitHub da questo ambiente.

**Opzione B: Usare la riga di comando**

Se preferisci usare il terminale o se il pulsante "Pubblica" non è disponibile:

1.  **Crea un nuovo repository su GitHub**:
    *   Vai sul tuo account GitHub e crea un nuovo repository vuoto. **Non** inizializzarlo con un file README, .gitignore o licenza, perché il tuo progetto li ha già.
    *   Dopo aver creato il repository, GitHub ti mostrerà una pagina con l'URL del repository. Sarà qualcosa di simile a `https://github.com/tuo-username/nome-tuo-repository.git`. Copia questo URL.

2.  **Carica il tuo codice da questo ambiente**:
    *   Apri un terminale in questo ambiente di sviluppo.
    *   GitHub fornisce le istruzioni per "...o carica un repository esistente dalla riga di comando" (in inglese: "...or push an existing repository from the command line"). Dovresti seguire quelle. I comandi saranno simili a questi (sostituisci l'URL con quello che hai copiato):
        ```bash
        git init
        git add .
        git commit -m "Primo commit"
        git branch -M main
        git remote add origin https://github.com/tuo-username/nome-tuo-repository.git
        git push -u origin main
        ```
    *   Questo caricherà tutti i file del tuo progetto nel tuo nuovo repository GitHub.

---

#### Parte 2: Collega Firebase a GitHub e Distribuisci

Una volta che il tuo codice è su GitHub (usando l'Opzione A o B), il passo finale è nella Firebase Console.

1.  **Vai alla Firebase Console**:
    *   Vai alla [Firebase Console](https://console.firebase.google.com/).
    *   Seleziona il progetto Firebase associato a questa app (l'ID del progetto è `studio-5269613713-d4938`).

2.  **Vai su App Hosting**:
    *   Nel menu di navigazione principale a sinistra, sotto la sezione "Build", clicca su **App Hosting**.

3.  **Collega il tuo Repository GitHub**:
    *   Segui le istruzioni a schermo per collegare il tuo account GitHub e selezionare il repository che hai appena creato.

4.  **Distribuisci (Deploy)**:
    *   Firebase App Hosting ti guiderà attraverso i passaggi finali. Imposterà una connessione che distribuirà automaticamente la tua app ogni volta che caricherai una nuova modifica sul tuo ramo `main`.

Una volta completata la prima distribuzione, riceverai un URL pubblico dove tu e chiunque altro potrete accedere alla tua applicazione.
