request GMAIL API

```
curl \
  'https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=5&key=[YOUR_API_KEY]' \
  --header 'Authorization: Bearer [YOUR_ACCESS_TOKEN]' \
  --header 'Accept: application/json' \
  --compressed
```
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
``` From, To, Subject, Date et Message-ID, ainsi que In-Reply-To et References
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
      ...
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
      ...
    ]
  },
  "sizeEstimate": 87216,
  "historyId": "856832",
  "internalDate": "1796297940000"
}

```

```
curl \
  'https://gmail.googleapis.com/gmail/v1/users/me/messages/18c0000000000000?format=full&key=[YOUR_API_KEY]' \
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
  "snippet": "<redacted>",
  "payload": {
    "partId": "",
    "mimeType": "multipart/related",
    "filename": "",
    "headers": [
          ...
    ],
    "body": {
      "size": 0
    },
    "parts": [
      {
        "partId": "0",
        "mimeType": "multipart/alternative",
        "filename": "",
        "headers": [
          {
            "name": "Content-Type",
            "value": "multipart/alternative; boundary=\"_000_example_\""
          }
        ],
        "body": {
          "size": 0
        },
        "parts": [
          {
            "partId": "0.0",
            "mimeType": "text/plain",
            "filename": "",
            "headers": [
              {
                "name": "Content-Type",
                "value": "text/plain; charset=\"iso-8859-1\""
              },
              {
                "name": "Content-Transfer-Encoding",
                "value": "quoted-printable"
              }
            ],
            "body": {
              "size": 763,
              "data": "<redacted>"
            }
          },
          {
            "partId": "0.1",
            "mimeType": "text/html",
            "filename": "",
            "headers": [
              {
                "name": "Content-Type",
                "value": "text/html; charset=\"iso-8859-1\""
              },
              {
                "name": "Content-Transfer-Encoding",
                "value": "quoted-printable"
              }
            ],
            "body": {
              "size": 3157,
              "data": "<redacted>"
            }
          }
        ]
      },
      {
        "partId": "1",
        "mimeType": "image/png",
        "filename": "image001.png",
        "headers": [
          {
            "name": "Content-Type",
            "value": "image/png; name=\"image001.png\""
          },
          {
            "name": "Content-Description",
            "value": "image001.png"
          },
          {
            "name": "Content-Disposition",
            "value": "inline; filename=\"image001.png\"; size=47020; creation-date=\"Thu, 03 Dec 2026 11:39:00 GMT\"; modification-date=\"Thu, 03 Dec 2026 11:39:00 GMT\""
          },
          {
            "name": "Content-ID",
            "value": "<redacted>"
          },
          {
            "name": "Content-Transfer-Encoding",
            "value": "base64"
          }
        ],
        "body": {
          "attachmentId": "<redacted>",
          "size": 47020
        }
      }
    ]
  },
  "sizeEstimate": 87216,
  "historyId": "856832",
  "internalDate": "1796297940000"
}

```

getProfile

```
curl \
  'https://gmail.googleapis.com/gmail/v1/users/me/profile?key=[YOUR_API_KEY]' \
  --header 'Authorization: Bearer [YOUR_ACCESS_TOKEN]' \
  --header 'Accept: application/json' \
  --compressed

```

```
{
  "emailAddress": "me@example.com",
  "messagesTotal": 676,
  "threadsTotal": 469,
  "historyId": "857310"
}
```

check history after archive last mail

```
curl \
  'https://gmail.googleapis.com/gmail/v1/users/me/history?startHistoryId=857310&key=[YOUR_API_KEY]' \
  --header 'Authorization: Bearer [YOUR_ACCESS_TOKEN]' \
  --header 'Accept: application/json' \
  --compressed

```

```
{
  "history": [
      ...
    {
      "id": "857486",
      "messages": [
        {
          "id": "18c0000000000000",
          "threadId": "18c0000000000000"
        }
      ],
      "labelsRemoved": [
        {
          "message": {
            "id": "18c0000000000000",
            "threadId": "18c0000000000000",
            "labelIds": [
              "IMPORTANT",
              "CATEGORY_UPDATES"
            ]
          },
          "labelIds": [
            "INBOX"
          ]
        }
      ]
    },
    {
      "id": "857487",
      "messages": [
        {
          "id": "18c0000000000000",
          "threadId": "18c0000000000000"
        }
      ]
    },
    {
      "id": "857488",
      "messages": [
        {
          "id": "18c0000000000000",
          "threadId": "18c0000000000000"
        }
      ]
    }
  ],
  "historyId": "857501"
}
```

