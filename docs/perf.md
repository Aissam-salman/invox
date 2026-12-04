￼![schema](/Users/salman/Library/Group\ Containers/group.com.apple.notes/Accounts/59BE2003-7209-49C2-9C00-EC0A9A148BE7/Media/4FB868F5-E5B7-4F03-9B16-869EC028A9B8/1_BC0317B9-D6D6-402D-8F5E-3AC670D539A0/Pasted\ Graphic.png)

Que se passe-t-il si tu archives un mail sans connexion internet ?

Le client enregistre l'action dans la db sqlite en local, met dans une file d'action, prevu
pour le worker, des que la connection revient, les actions sont envoyer au server

Pourquoi l'UI ne fait-elle jamais de fetch directement ?
Afin d'accelerer le processus d'affichage des diff info, le max d'info est prefetch, afin de servire le plus rapidement possible, la responsabilite est cote server independant de la connection de l'utilisateur, server au coeur du reseau internet, donc plus rapide de fetch depuis server

Pourquoi garder Postgres alors que Gmail stocke déjà tout ?
Si pas de maj, alors pas besoin de reget l'ensemble des emails, tjr une question de vitesse, si j'ai saisie, elle sert de cache

Pourquoi l'IA tourne-t-elle côté serveur et pas dans le navigateur ?
secu et encapsulation, possible de mutualiser ?? 


Google gmail archivage d’un email en :
 Le click (au relâchement). C'est lui qui déclenche  l'archivage. Donc feedback visible ≈ 29 ms.

  - Gmail, archivage :
    - premier feedback (toast) en environ 50–65 ms ;
    - interface entièrement à jour en environ 85–130 ms ;
    - confirmation serveur à environ 680 ms.
  - Gmail fait bien de l'UI optimiste : l'écran change environ 550 ms avant la
    confirmation.
  - Gmail attend environ 360 ms avant d'envoyer la requête. Probablement pour
    regrouper plusieurs actions dans un seul appel.
  - Objectif pour Inbox : tout l'écran à jour en moins de 16 ms, soit une seule
    image, sans tâche reportée.
- Gmail, ouverture d'un mail en cache :
    - texte visible en environ 110–130 ms ;
    - mail complet en environ 300 ms ;
    - une long task de 76 ms.
  - Objectif Inbox : texte visible en moins de 50 ms, sans aucune tâche de plus de 16 ms.

10 interactions les plus courantes dans un client mail : 
- Lire email
- Créer un nouveau email
- Répondre email
- Archiver
- Supprimer
- Ranger email
- Spam
- Chercher un mail en particulier
- Vider la corbeille 
- Envoyer un document en pièce jointe

Solution 
# Performance budgets

Rule: visible feedback under 100 ms, no main-thread task over 16 ms.

| Interaction                     | Budget  | How to measure                          |
|---------------------------------|---------|-----------------------------------------|
| Move selection (j/k)            | 16 ms   | Performance panel, keydown -> paint     |
| Open a thread                   | 50 ms   | performance.mark around render          |
| Archive / mark read             | 16 ms   | keydown -> row removed                  |
| Open command palette            | 16 ms   | keydown -> palette painted              |
| Local search (first results)    | 100 ms  | input event -> results painted          |
| Switch label / view             | 50 ms   | click -> list painted                   |
| Open compose                    | 50 ms   | keydown -> editor focused               |
| Send (optimistic)               | 16 ms   | keydown -> "sent" state shown           |
| Cold start (cached data)        | 800 ms  | navigation start -> inbox painted       |
| New mail visible after arrival  | 3 s     | Gmail timestamp -> row inserted         |
￼
## API GMAIL   

Message :  
- Mail
- Id 
- threadId
- Liste labelIds

Thread :
- Liste message d’une même conversation

Label :
- Nom 
- Categorie

Archiver => retirer le label INBOX, 
marquer comme lu => retirer UNREAD

Actions :  
- Messages.modify
- Threads.modify

Quotas : environ 250 unités par seconde et par utilisateur. messages.get coûte 5 unités, messages.list 5, messages.modify 5, history.list 2. Les requêtes peuvent être groupées en batch (Google recommande 50 maximum par lot).


```
curl \
  'https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=5&key=[YOUR_API_KEY]' \
  --header 'Authorization: Bearer [YOUR_ACCESS_TOKEN]' \
  --header 'Accept: application/json' \
  --compressed
```
Resultat
```
{
  "messages": [
    {
      "id": "18c0000000000000",
      "threadId": "18c0000000000000"
    },
    {
      "id": "18c0000000000000",
      "threadId": "18c0000000000000"
    },
    {
      "id": "18c0000000000000",
      "threadId": "18c0000000000000"
    },
    {
      "id": "18c0000000000000",
      "threadId": "18c0000000000000"
    },
    {
      "id": "18c0000000000000",
      "threadId": "18c0000000000000"
    }
  ],
  "nextPageToken": "09936235624457243040",
  "resultSizeEstimate": 201
}
```

```
curl \
  'https://gmail.googleapis.com/gmail/v1/users/me/messages/18c0000000000000?format=metadata&key=[YOUR_API_KEY]' \
  --header 'Authorization: Bearer [YOUR_ACCESS_TOKEN]' \
  --header 'Accept: application/json' \
  --compressed
```
```
{
  "id": "18c0000000000000",
  "threadId": "18c0000000000000",
  "labelIds": [
    "IMPORTANT",
    "CATEGORY_PERSONAL",
    "INBOX"
  ],
  "payload": {
    "partId": "",
    "headers": [
      {
        "name": "Delivered-To",
        "value": "<redacted>"
      },
      {
        "name": "Received",
        "value": "<redacted>"
      },
      {
        "name": "X-Forwarded-Encrypted",
        "value": "<redacted>"
      },
      {
        "name": "X-Received",
        "value": "<redacted>"
      },
      {
        "name": "ARC-Seal",
        "value": "<redacted>"
      },
      {
        "name": "ARC-Message-Signature",
        "value": "<redacted>"
      },
      {
        "name": "ARC-Authentication-Results",
        "value": "<redacted>"
      },
      {
        "name": "Return-Path",
        "value": "<redacted>"
      },
      {
        "name": "Received",
        "value": "<redacted>"
      },
      {
        "name": "Received-SPF",
        "value": "<redacted>"
      },
      {
        "name": "Authentication-Results",
        "value": "<redacted>"
      },
      {
        "name": "X-Sender-Id",
        "value": "<redacted>"
      },
      {
        "name": "Received",
        "value": "<redacted>"
      },
      {
        "name": "Received",
        "value": "<redacted>"
      },
      {
        "name": "X-Sender-Id",
        "value": "<redacted>"
      },
      {
        "name": "X-MC-Relay",
        "value": "<redacted>"
      },
      {
        "name": "X-MC-Copy",
        "value": "<redacted>"
      },
      {
        "name": "X-MailChannels-SenderId",
        "value": "<redacted>"
      },
      {
        "name": "X-MailChannels-Auth-Id",
        "value": "<redacted>"
      },
      {
        "name": "X-Fumbling-Glossy",
        "value": "<redacted>"
      },
      {
        "name": "X-MC-Loop-Signature",
        "value": "<redacted>"
      },
      {
        "name": "X-MC-Ingress-Time",
        "value": "<redacted>"
      },
      {
        "name": "Received",
        "value": "<redacted>"
      },
      {
        "name": "X-Spam-Status",
        "value": "<redacted>"
      },
      {
        "name": "X-MailPropre-MailScanner-From",
        "value": "<redacted>"
      },
      {
        "name": "X-MailPropre-MailScanner-SpamCheck",
        "value": "<redacted>"
      },
      {
        "name": "X-MailPropre-MailScanner",
        "value": "<redacted>"
      },
      {
        "name": "X-MailPropre-MailScanner-ID",
        "value": "<redacted>"
      },
      {
        "name": "X-MailPropre-MailScanner-Information",
        "value": "<redacted>"
      },
      {
        "name": "DKIM-Signature",
        "value": "<redacted>"
      },
      {
        "name": "X-Sieve",
        "value": "<redacted>"
      },
      {
        "name": "X-Sieve-Redirected-From",
        "value": "<redacted>"
      },
      {
        "name": "Delivered-To",
        "value": "<redacted>"
      },
      {
        "name": "ARC-Seal",
        "value": "<redacted>"
      },
      {
        "name": "ARC-Message-Signature",
        "value": "<redacted>"
      },
      {
        "name": "ARC-Authentication-Results",
        "value": "<redacted>"
      },
      {
        "name": "DKIM-Signature",
        "value": "<redacted>"
      },
      {
        "name": "From",
        "value": "Jane Doe \u003cjane.doe@example.com\u003e"
      },
      {
        "name": "To",
        "value": "\u003cme@example.com\u003e"
      },
      {
        "name": "Subject",
        "value": "Example subject"
      },
      {
        "name": "Thread-Topic",
        "value": "<redacted>"
      },
      {
        "name": "Thread-Index",
        "value": "<redacted>"
      },
      {
        "name": "Date",
        "value": "Thu, 1 Jan 2026 12:00:00 +0000"
      },
      {
        "name": "Message-ID",
        "value": "<redacted>"
      },
      {
        "name": "Accept-Language",
        "value": "<redacted>"
      },
      {
        "name": "Content-Language",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Has-Attach",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-TNEF-Correlator",
        "value": "<redacted>"
      },
      {
        "name": "authentication-results",
        "value": "<redacted>"
      },
      {
        "name": "x-ms-publictraffictype",
        "value": "<redacted>"
      },
      {
        "name": "x-ms-traffictypediagnostic",
        "value": "<redacted>"
      },
      {
        "name": "x-ms-office365-filtering-correlation-id",
        "value": "<redacted>"
      },
      {
        "name": "x-ms-exchange-senderadcheck",
        "value": "<redacted>"
      },
      {
        "name": "x-ms-exchange-antispam-relay",
        "value": "<redacted>"
      },
      {
        "name": "x-microsoft-antispam",
        "value": "<redacted>"
      },
      {
        "name": "x-microsoft-antispam-message-info",
        "value": "<redacted>"
      },
      {
        "name": "x-forefront-antispam-report",
        "value": "<redacted>"
      },
      {
        "name": "x-ms-exchange-antispam-messagedata-chunkcount",
        "value": "<redacted>"
      },
      {
        "name": "x-ms-exchange-antispam-messagedata-0",
        "value": "<redacted>"
      },
      {
        "name": "x-ms-exchange-antispam-messagedata-1",
        "value": "<redacted>"
      },
      {
        "name": "Content-Type",
        "value": "multipart/related; boundary=\"_000_example_\"; type=\"multipart/alternative\""
      },
      {
        "name": "MIME-Version",
        "value": "1.0"
      },
      {
        "name": "X-OriginatorOrg",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-AuthAs",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-AuthSource",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-Network-Message-Id",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-originalarrivaltime",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-fromentityheader",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-id",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-mailboxtype",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-userprincipalname",
        "value": "<redacted>"
      },
      {
        "name": "X-MS-Exchange-Transport-CrossTenantHeadersStamped",
        "value": "<redacted>"
      },
      {
        "name": "X-Spam-Status",
        "value": "<redacted>"
      },
      {
        "name": "X-Spam-Score",
        "value": "<redacted>"
      },
      {
        "name": "X-Spam-Bar",
        "value": "<redacted>"
      },
      {
        "name": "X-Ham-Report",
        "value": "<redacted>"
      },
      {
        "name": "X-Spam-Flag",
        "value": "<redacted>"
      },
      {
        "name": "X-AntiAbuse",
        "value": "<redacted>"
      },
      {
        "name": "X-AntiAbuse",
        "value": "<redacted>"
      },
      {
        "name": "X-AntiAbuse",
        "value": "<redacted>"
      },
      {
        "name": "X-AntiAbuse",
        "value": "<redacted>"
      },
      {
        "name": "X-AntiAbuse",
        "value": "<redacted>"
      },
      {
        "name": "X-Get-Message-Sender-Via",
        "value": "<redacted>"
      },
      {
        "name": "X-Authenticated-Sender",
        "value": "<redacted>"
      },
      {
        "name": "X-Source",
        "value": "<redacted>"
      },
      {
        "name": "X-Source-Args",
        "value": "<redacted>"
      },
      {
        "name": "X-Source-Dir",
        "value": "<redacted>"
      }
    ]
  },
  "sizeEstimate": 87216,
  "historyId": "856832",
  "internalDate": "1796297940000"
}

```
