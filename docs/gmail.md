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
      "id": "1a23bb38dfc585dc",
      "threadId": "1a23bb38dfc585dc"
    },
    {
      "id": "1a23ad588a717cd8",
      "threadId": "1a23ad588a717cd8"
    },
    {
      "id": "1a23ac0f493880cb",
      "threadId": "1a23ac0f493880cb"
    },
    {
      "id": "1a23ac0efc5988ed",
      "threadId": "1a23ac0efc5988ed"
    },
    {
      "id": "1a23ac039c715943",
      "threadId": "1a23ac039c715943"
    }
  ],
  "nextPageToken": "09936235624457243040",
  "resultSizeEstimate": 201
}
```

```
curl \
  'https://gmail.googleapis.com/gmail/v1/users/me/messages/1a23bb38dfc585dc?format=metadata&key=[YOUR_API_KEY]' \
  --header 'Authorization: Bearer [YOUR_ACCESS_TOKEN]' \
  --header 'Accept: application/json' \
  --compressed
```
``` From, To, Subject, Date et Message-ID, ainsi que In-Reply-To et References
{
  "id": "1a23bb38dfc585dc",
  "threadId": "1a23bb38dfc585dc",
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
        "value": "v=1; a=rsa-sha256; q=dns/txt; c=relaxed/relaxed; d=jazj9753.odns.fr; s=default; h=MIME-Version:Content-Type:Message-ID:Date: Subject:To:From:Sender:Reply-To:Cc:Content-Transfer-Encoding:Content-ID: Content-Description:Resent-Date:Resent-From:Resent-Sender:Resent-To:Resent-Cc :Resent-Message-ID:In-Reply-To:References:List-Id:List-Help:List-Unsubscribe: List-Unsubscribe-Post:List-Subscribe:List-Post:List-Owner:List-Archive; bh=hTEY/6n0HH293Og8rJ41P5dE/X8uUSvokbUL+v4akdk=; b=XLsKYRL3s1PUBvKgJNFmKxwjnn JW1ZpjxfiOWE1H3cN8edGnRu1Z9X09eAXWFB/b9G6fy/YrRRCzd9B/iaOTjWA0h1blBqW33uBjg7P jmnhsno2BPOj5HLJgmh3YTiYgcy2SPbw4lpbIIHE8f6FjOVd0JH60QJY5KPIswDMBTKh32NEY6gmx FiX5vsOCO4+Wlw12roIkqraH9dRcQLlNLaiF6SKLErspKBwaJWEzmzzykn/TLfrrIUsn9yocXHn7T 0np8/dKOFe8caF1SuDrSE1lOOOmldn3DqIaZ/CmFQWtDtMOznyF2/Y3qbPTXjb30VdYvH6gl8l3DH LQ0lbsKQ==;"
      },
      {
        "name": "From",
        "value": "Milan Momtaz \u003cMilan.Momtaz@wiico.fr\u003e"
      },
      {
        "name": "To",
        "value": "\"dev@minkey.fr\" \u003cdev@minkey.fr\u003e"
      },
      {
        "name": "Subject",
        "value": "Demande WIICO"
      },
      {
        "name": "Thread-Index",
        "value": "Ad2DGslfGemG3zBLSseqp9VAmOdYow=="
      },
      {
        "name": "Date",
        "value": "Thu, 3 Dec 2026 11:39:00 +0000"
      },
      {
        "name": "Message-ID",
        "value": "\u003cPATP264MB7355DC5199BE1251E24E7EF7F24B2@PATP264MB7355.FRAP264.PROD.OUTLOOK.COM\u003e"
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
  'https://gmail.googleapis.com/gmail/v1/users/me/messages/1a23bb38dfc585dc?format=full&key=[YOUR_API_KEY]' \
  --header 'Authorization: Bearer [YOUR_ACCESS_TOKEN]' \
  --header 'Accept: application/json' \
  --compressed

```
```
{
  "id": "1a23bb38dfc585dc",
  "threadId": "1a23bb38dfc585dc",
  "labelIds": [
    "IMPORTANT",
    "CATEGORY_PERSONAL",
    "INBOX"
  ],
  "snippet": "Aissam, Je vais me brancher avec France travail en API et ils m&#39;ont remonté une erreur, Sur wiico.fr, les liens « Politique de confidentialité » et « Mentions légales » du bas de page pointent vers",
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
            "value": "multipart/alternative; boundary=\"_000_PATP264MB7355DC5199BE1251E24E7EF7F24B2PATP264MB7355FRAP_\""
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
              "data": "QWlzc2FtLA0KSmUgdmFpcyBtZSBicmFuY2hlciBhdmVjIEZyYW5jZSB0cmF2YWlsIGVuIEFQSSBldCBpbHMgbSdvbnQgcmVtb250w6kgdW5lIGVycmV1ciwNCg0KU3VyIHdpaWNvLmZyLCBsZXMgbGllbnMgwqsgUG9saXRpcXVlIGRlIGNvbmZpZGVudGlhbGl0w6kgwrsgZXQgwqsgTWVudGlvbnMgbMOpZ2FsZXMgwrsgZHUgYmFzIGRlIHBhZ2UgcG9pbnRlbnQgdmVycyAvbnVsbCwgc3VyIHRvdXRlcyBsZXMgcGFnZXMuIExlIGxpZW4gTGlua2VkSW4gcG9pbnRlIGF1c3NpIHZlcnMgd2lpY28uZnIvaHR0cHM6Ly93d3cubGlua2VkaW4uY29tL2NvbXBhbnkvd2lpY28uDQoNClBvdXJ0YW50LCBkYW5zIFN0cmFwaSAoR2xvYmFsID4gZm9vdGVyID4gbGF3KSwgbGVzIGhyZWYgc29udCBiaWVuIHJlbnNlaWduw6lzIGV0IHB1Ymxpw6lzIChwb2xpdGlxdWUtZGUtY29uZmlkZW50aWFsaXRlIGV0IG1lbnRpb25zLWxlZ2FsZXMpLiBMZSBmb290ZXIgYWZmaWNow6kgc3VyIGxlIHNpdGUgbmUgY29ycmVzcG9uZCBwYXMgw6AgY2VsdWkgZGUgR2xvYmFsIDogaWwgc2VtYmxlIHByb3ZlbmlyIGQndW5lIGF1dHJlIHNvdXJjZSBvdSBkJ3VuZSBhbmNpZW5uZSB2ZXJzaW9uIGVuIGNhY2hlLg0KDQpQb3V2ZXotdm91cyBjb3JyaWdlciBjZWxhIGV0IHJlcHVibGllciBsZSBzaXRlID8gRnJhbmNlIFRyYXZhaWwgbWUgZGVtYW5kZSBjZXMgcGFnZXMsIGMnZXN0IHVyZ2VudC4NCg0KTWVyY2ksDQpNaWxhbg0KW2NpZDppbWFnZTAwMS5wbmdAMDFERDgzMjMuNDRGRURCQjBdDQoNCg0K"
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
              "data": "PGh0bWwgeG1sbnM6dj0idXJuOnNjaGVtYXMtbWljcm9zb2Z0LWNvbTp2bWwiIHhtbG5zOm89InVybjpzY2hlbWFzLW1pY3Jvc29mdC1jb206b2ZmaWNlOm9mZmljZSIgeG1sbnM6dz0idXJuOnNjaGVtYXMtbWljcm9zb2Z0LWNvbTpvZmZpY2U6d29yZCIgeG1sbnM6bT0iaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS9vZmZpY2UvMjAwNC8xMi9vbW1sIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvVFIvUkVDLWh0bWw0MCI-DQo8aGVhZD4NCjxtZXRhIGh0dHAtZXF1aXY9IkNvbnRlbnQtVHlwZSIgY29udGVudD0idGV4dC9odG1sOyBjaGFyc2V0PWlzby04ODU5LTEiPg0KPG1ldGEgbmFtZT0iR2VuZXJhdG9yIiBjb250ZW50PSJNaWNyb3NvZnQgV29yZCAxNSAoZmlsdGVyZWQgbWVkaXVtKSI-DQo8IS0tW2lmICFtc29dPjxzdHlsZT52XDoqIHtiZWhhdmlvcjp1cmwoI2RlZmF1bHQjVk1MKTt9DQpvXDoqIHtiZWhhdmlvcjp1cmwoI2RlZmF1bHQjVk1MKTt9DQp3XDoqIHtiZWhhdmlvcjp1cmwoI2RlZmF1bHQjVk1MKTt9DQouc2hhcGUge2JlaGF2aW9yOnVybCgjZGVmYXVsdCNWTUwpO30NCjwvc3R5bGU-PCFbZW5kaWZdLS0-PHN0eWxlPjwhLS0NCi8qIEZvbnQgRGVmaW5pdGlvbnMgKi8NCkBmb250LWZhY2UNCgl7Zm9udC1mYW1pbHk6IkNhbWJyaWEgTWF0aCI7DQoJcGFub3NlLTE6MiA0IDUgMyA1IDQgNiAzIDIgNDt9DQpAZm9udC1mYWNlDQoJe2ZvbnQtZmFtaWx5OkFwdG9zOw0KCXBhbm9zZS0xOjIgMTEgMCA0IDIgMiAyIDIgMiA0O30NCi8qIFN0eWxlIERlZmluaXRpb25zICovDQpwLk1zb05vcm1hbCwgbGkuTXNvTm9ybWFsLCBkaXYuTXNvTm9ybWFsDQoJe21hcmdpbjowY207DQoJZm9udC1zaXplOjEyLjBwdDsNCglmb250LWZhbWlseToiQXB0b3MiLHNhbnMtc2VyaWY7DQoJbXNvLWxpZ2F0dXJlczpzdGFuZGFyZGNvbnRleHR1YWw7DQoJbXNvLWZhcmVhc3QtbGFuZ3VhZ2U6RU4tVVM7fQ0Kc3Bhbi5FbWFpbFN0eWxlMTcNCgl7bXNvLXN0eWxlLXR5cGU6cGVyc29uYWwtY29tcG9zZTsNCglmb250LWZhbWlseToiQXB0b3MiLHNhbnMtc2VyaWY7DQoJY29sb3I6d2luZG93dGV4dDt9DQouTXNvQ2hwRGVmYXVsdA0KCXttc28tc3R5bGUtdHlwZTpleHBvcnQtb25seTsNCgltc28tZmFyZWFzdC1sYW5ndWFnZTpFTi1VUzt9DQpAcGFnZSBXb3JkU2VjdGlvbjENCgl7c2l6ZTo2MTIuMHB0IDc5Mi4wcHQ7DQoJbWFyZ2luOjcwLjg1cHQgNzAuODVwdCA3MC44NXB0IDcwLjg1cHQ7fQ0KZGl2LldvcmRTZWN0aW9uMQ0KCXtwYWdlOldvcmRTZWN0aW9uMTt9DQotLT48L3N0eWxlPjwhLS1baWYgZ3RlIG1zbyA5XT48eG1sPg0KPG86c2hhcGVkZWZhdWx0cyB2OmV4dD0iZWRpdCIgc3BpZG1heD0iMTAyNiIgLz4NCjwveG1sPjwhW2VuZGlmXS0tPjwhLS1baWYgZ3RlIG1zbyA5XT48eG1sPg0KPG86c2hhcGVsYXlvdXQgdjpleHQ9ImVkaXQiPg0KPG86aWRtYXAgdjpleHQ9ImVkaXQiIGRhdGE9IjEiIC8-DQo8L286c2hhcGVsYXlvdXQ-PC94bWw-PCFbZW5kaWZdLS0-DQo8L2hlYWQ-DQo8Ym9keSBsYW5nPSJGUiIgbGluaz0iIzQ2Nzg4NiIgdmxpbms9IiM5NjYwN0QiIHN0eWxlPSJ3b3JkLXdyYXA6YnJlYWstd29yZCI-DQo8ZGl2IGNsYXNzPSJXb3JkU2VjdGlvbjEiPg0KPHAgY2xhc3M9Ik1zb05vcm1hbCI-QWlzc2FtLDxvOnA-PC9vOnA-PC9wPg0KPHAgY2xhc3M9Ik1zb05vcm1hbCI-SmUgdmFpcyBtZSBicmFuY2hlciBhdmVjIEZyYW5jZSB0cmF2YWlsIGVuIEFQSSBldCBpbHMgbSYjODIxNztvbnQgcmVtb250w6kgdW5lIGVycmV1ciw8bzpwPjwvbzpwPjwvcD4NCjxwIGNsYXNzPSJNc29Ob3JtYWwiPjxvOnA-Jm5ic3A7PC9vOnA-PC9wPg0KPHAgY2xhc3M9Ik1zb05vcm1hbCI-U3VyIHdpaWNvLmZyLCBsZXMgbGllbnMgwqsgUG9saXRpcXVlIGRlIGNvbmZpZGVudGlhbGl0w6kgwrsgZXQgwqsgTWVudGlvbnMgbMOpZ2FsZXMgwrsgZHUgYmFzIGRlIHBhZ2UgcG9pbnRlbnQgdmVycyAvbnVsbCwgc3VyIHRvdXRlcyBsZXMgcGFnZXMuIExlIGxpZW4gTGlua2VkSW4gcG9pbnRlIGF1c3NpIHZlcnMgd2lpY28uZnIvaHR0cHM6Ly93d3cubGlua2VkaW4uY29tL2NvbXBhbnkvd2lpY28uPG86cD48L286cD48L3A-DQo8cCBjbGFzcz0iTXNvTm9ybWFsIj48bzpwPiZuYnNwOzwvbzpwPjwvcD4NCjxwIGNsYXNzPSJNc29Ob3JtYWwiPlBvdXJ0YW50LCBkYW5zIFN0cmFwaSAoR2xvYmFsICZndDsgZm9vdGVyICZndDsgbGF3KSwgbGVzIGhyZWYgc29udCBiaWVuIHJlbnNlaWduw6lzIGV0IHB1Ymxpw6lzIChwb2xpdGlxdWUtZGUtY29uZmlkZW50aWFsaXRlIGV0IG1lbnRpb25zLWxlZ2FsZXMpLiBMZSBmb290ZXIgYWZmaWNow6kgc3VyIGxlIHNpdGUgbmUgY29ycmVzcG9uZCBwYXMgw6AgY2VsdWkgZGUgR2xvYmFsIDogaWwgc2VtYmxlIHByb3ZlbmlyIGQndW5lIGF1dHJlDQogc291cmNlIG91IGQndW5lIGFuY2llbm5lIHZlcnNpb24gZW4gY2FjaGUuPG86cD48L286cD48L3A-DQo8cCBjbGFzcz0iTXNvTm9ybWFsIj48bzpwPiZuYnNwOzwvbzpwPjwvcD4NCjxwIGNsYXNzPSJNc29Ob3JtYWwiPlBvdXZlei12b3VzIGNvcnJpZ2VyIGNlbGEgZXQgcmVwdWJsaWVyIGxlIHNpdGUgPyBGcmFuY2UgVHJhdmFpbCBtZSBkZW1hbmRlIGNlcyBwYWdlcywgYydlc3QgdXJnZW50LjxvOnA-PC9vOnA-PC9wPg0KPHAgY2xhc3M9Ik1zb05vcm1hbCI-PG86cD4mbmJzcDs8L286cD48L3A-DQo8cCBjbGFzcz0iTXNvTm9ybWFsIj5NZXJjaSw8bzpwPjwvbzpwPjwvcD4NCjxwIGNsYXNzPSJNc29Ob3JtYWwiPk1pbGFuPG86cD48L286cD48L3A-DQo8cCBjbGFzcz0iTXNvTm9ybWFsIj48c3BhbiBzdHlsZT0ibXNvLWZhcmVhc3QtbGFuZ3VhZ2U6RlIiPjxpbWcgd2lkdGg9IjYyNyIgaGVpZ2h0PSIyODYiIHN0eWxlPSJ3aWR0aDo2LjUyNmluO2hlaWdodDoyLjk3OTFpbiIgaWQ9IkltYWdlX3gwMDIwXzEiIHNyYz0iY2lkOmltYWdlMDAxLnBuZ0AwMUREODMyMy40NEZFREJCMCI-PG86cD48L286cD48L3NwYW4-PC9wPg0KPHAgY2xhc3M9Ik1zb05vcm1hbCI-PHNwYW4gc3R5bGU9Im1zby1mYXJlYXN0LWxhbmd1YWdlOkZSIj48bzpwPiZuYnNwOzwvbzpwPjwvc3Bhbj48L3A-DQo8cCBjbGFzcz0iTXNvTm9ybWFsIj48bzpwPiZuYnNwOzwvbzpwPjwvcD4NCjwvZGl2Pg0KPC9ib2R5Pg0KPC9odG1sPg0K"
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
            "value": "\u003cimage001.png@01DD8323.44FEDBB0\u003e"
          },
          {
            "name": "Content-Transfer-Encoding",
            "value": "base64"
          }
        ],
        "body": {
          "attachmentId": "ANGjdJ_CW9srxJqR0mtPBg2jRypqNOg8CaHJwoAhTlB2qkS6GHVvGlWk4ioAVI7p2CVTUc2Mm4Gg5BxbVdX8lEpYpxHqPs-Xgc_lb0mzsmP-d0PSZi6AtuVaZasDULxK1omsAJRKBR3bXQglxM-AthL1X_e4rExYxzPeyOzFm4ZGUpiz9251PPXKXhzOaIjbqYYg3jXxvp8m5wfzQl785umPwd6e2Dqbu02PZc3GpwXyb9LF_Vje5xl0-xkjxcWyVKBHMFGTjqepBlyATk7MJKqod_IMemCdu8WkfJ6RhPQRJJcxrxza6ZZcT1ToUmLuN4AkgHFwy2cJo-pSN2uoETl-Z0kIlCVrQ-Eal1ohj3MFzSc4lzcoPzQiPlJirH0Q3AdYvplxkkbVLBm_1-Qz",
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
  "emailAddress": "aissam.lamjadab@gmail.com",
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
          "id": "1a212b17be7b8e17",
          "threadId": "1a212b17be7b8e17"
        }
      ],
      "labelsRemoved": [
        {
          "message": {
            "id": "1a212b17be7b8e17",
            "threadId": "1a212b17be7b8e17",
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
          "id": "1a212b17be7b8e17",
          "threadId": "1a212b17be7b8e17"
        }
      ]
    },
    {
      "id": "857488",
      "messages": [
        {
          "id": "1a212b17be7b8e17",
          "threadId": "1a212b17be7b8e17"
        }
      ]
    }
  ],
  "historyId": "857501"
}
```

