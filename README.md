<p align="center"><img src="docs/banner_she.jpg" alt="SHE - Search Hospital Employees" width="100%"></p>

# SHE – Search Hospital Employees (prototip app mòbil)

Sistema de localització del personal del bloc quirúrgic de l'**Hospital Mar i Muntanya** (fictici) basat en etiquetes BLE, pantalles de passadís i aplicació mòbil per al personal sanitari, pensat per localitzar companys i enviar avisos interns sense megafonia.

Aquest repositori conté el **prototip navegable** de l'aplicació mòbil Android (mostrat dins d'un marc de mòbil de `390×844` i amb vista horitzontal de tauleta per al Mode quiròfan), implementat amb dades simulades en memòria i sense backend real.

## Context

Projecte del mòdul de **Digitalització (1665)** del cicle formatiu de **Desenvolupament d'Aplicacions Multiplataforma (DAM)**, curs **2026-27**.  
Prototip dissenyat i generat amb **Google AI Studio**.

## Pantalles i històries d'usuari

| Pantalla | Història d'usuari (HU) | Descripció funcional |
| :--- | :--- | :--- |
| **Inici de sessió** | — | Logotip SHE, lectura simulada de targeta (*"Apropa la teva targeta"*), camp de PIN de 4 xifres, botó **Entrar** cap a Cerca i accés directe al **Mode quiròfan**. |
| **Cerca de personal** | **HU-05** | Cerca per nom o rol, filtres per rol (*Anestesista, Cirurgià/ana, Infermer/a, Zelador/a, Tècnic/a*) i llistat de professionals amb zona actual i xip d'estat. |
| **Fitxa del professional** | **HU-06** | Detall amb rol, zona actual, estat i darrera detecció BLE. Permet triar motiu opcional (*Urgent, Consulta, Relleu*) i enviar un avís amb seguiment (*Enviat → Llegit → Resposta: Vinc* o *Sense resposta* als 60 s per reenviar). |
| **Avís rebut** | **HU-06, HU-07** | Pantalla de notificació entrant (accessible des de la demo a *El meu estat*) amb remitent, zona d'origen, motiu, indicador *"Connectat al servidor local"* i botons **Vinc** / **No puc**. |
| **El meu estat** | **HU-08** | Gestió de la disponibilitat pròpia (*Disponible, Ocupat, En pausa*), visualització de la zona detectada, historial de canvis amb hora i botons de demo per simular recepció d'avisos i alertes. |
| **Activar alerta** | **HU-09, HU-11** | Selecció de zona i rols necessaris amb diàleg de confirmació. Mostra la recomanació per regles amb el candidat més proper i disponible, temps estimat i estat (*Avisat / En camí*). |
| **Alerta prioritària rebuda** | **HU-10** | Avís emergent a pantalla completa en vermell (*"ALERTA – Quiròfan 4 – Es necessita Anestesista"*) amb compte enrere de 30 s i botons **Vinc** / **No puc**. |
| **Mode quiròfan** | **HU-21** | Vista horitzontal tipus tauleta de paret per a la infermera circulant del Quiròfan 4, amb indicador *"Polsador de peu connectat"* i resposta **Vinc** / **No puc** en nom de l'equip de dins. |

## Paleta de colors

- **Color principal:** `#46A38F` (capçaleres, botons principals, pestanya activa a la barra inferior i elements destacats, amb text i icones en blanc `#FFFFFF`).
- **Color secundari:** `#B6D7DF` (xips de filtre actius, targetes seleccionades, avatars i contenidors secundaris).
- **Alertes:** vermell reservat exclusivament per a les alertes (*Activar alerta* i *Alerta prioritària rebuda*).
- **Xips d'estat:** colors diferenciats per a *Disponible* (verd), *Ocupat* (taronja), *En pausa* (gris), *En intervenció* (morat), *Fora de torn* i *Sense senyal*.

## Tecnologies

- **React 19** (`react`, `react-dom`)
- **TypeScript**
- **Vite** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide React** (`lucide-react`) per a la iconografia

## Com executar-lo en local

### Requisits previs

- **Node.js** (recomanat v18 o superior) i **npm** instal·lats.

### Passos

1. Instal·la les dependències del projecte:
   ```bash
   npm install
   ```
2. Inicia el servidor de desenvolupament:
   ```bash
   npm run dev
   ```
3. Obre el navegador a l'adreça que mostra la consola (per defecte `http://localhost:3000`).

## Limitacions

- Totes les dades (personal, zones, historials, avisos i recomanacions) són **simulades en memòria**; en recarregar la pàgina es reinicien.
- **Sense autenticació real** (el PIN de 4 xifres i la lectura de targeta són simulats).
- **Sense connexió real** amb cap servidor local ni amb etiquetes o balises BLE físiques.
- És una primera versió de prototipatge orientada únicament a validar el disseny i els fluxos de navegació.

## Pròxims passos

- Connectar l'aplicació amb el servidor local del bloc quirúrgic mitjançant **WebSocket / MQTT** per rebre posicions BLE i avisos en temps real.
- Desenvolupar l'aplicació **Android nativa amb Kotlin** (i Jetpack Compose / Material Design 3) integrant el lector NFC/BLE real.

## Cartell del projecte

<p align="center"><a href="docs/poster_she.pdf"><img src="docs/poster_she.jpg" alt="Cartell SHE" width="480"></a></p>

Cartell complet en PDF: [docs/poster_she.pdf](docs/poster_she.pdf)
