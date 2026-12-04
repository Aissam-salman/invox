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
```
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
      {
        "name": "Delivered-To",
        "value": "aissam.lamjadab@gmail.com"
      },
      {
        "name": "Received",
        "value": "by 2002:a05:6174:8093:20b0:586:aac7:106b with SMTP id j19-n2csp3264871mdu;        Thu, 3 Dec 2026 03:39:12 -0800 (PST)"
      },
      {
        "name": "X-Forwarded-Encrypted",
        "value": "i=3; AL+hErH5c1cemvMQvZOssBUXKyf5ll3Ld5CwbZ13+EXCKxtojCj35EIm3NOauq+/GBkbsnDpVzUcXF6OABw0Zk5Ejtg=@gmail.com"
      },
      {
        "name": "X-Received",
        "value": "by 2002:a17:902:cec4:b0:2ef:f392:38b7 with SMTP id d9443c01a7336-2f03f1a1841mr487346155ad.24.1796297952606;        Thu, 03 Dec 2026 03:39:12 -0800 (PST)"
      },
      {
        "name": "ARC-Seal",
        "value": "i=2; a=rsa-sha256; t=1796297952; cv=pass;        d=google.com; s=arc-20260327;        b=ZLz+F2lIWn06S/bxNY+6gcdZqFqOCZ/N8tVakQefCOA3Sib/ksBQNh6W4sDa5cWYZw         GuOsLp46ivXEoozKPpg5yWkT/LhNHqVbLgc8EK10EKZvvf+jGfPB7GL/orj5XscHiJXa         6heKZeu9ayjiLDLSOEeTxXAiRtzM4I6UEgVQjmO15p7vvRxXqHvF73IH3wPF8KCmQ23z         vbV0itZ6f/WFB0yBG7zOJmDnWHMCu9whl+emU6azk55QzsB3hd3mV/hSDYES6rj1y9Yt         7uE7kB2id/7F3xkEX1OYBNb8puWhJqgc4qQ0zHWXxeto3mGlUHRng2TEAvdugK8X2GSl         CDGg=="
      },
      {
        "name": "ARC-Message-Signature",
        "value": "i=2; a=rsa-sha256; c=relaxed/relaxed; d=google.com; s=arc-20260327;        h=mime-version:content-language:accept-language:message-id:date         :thread-index:thread-topic:subject:to:from:dkim-signature         :delivered-to:dkim-signature;        bh=hTEY/6n0HH293Og8rJ41P5dE/X8uUSvokbUL+v4akdk=;        fh=CHttEl9jD5+gYgeM64c2Ens0uA9SsihQm2eursmdEow=;        b=mp8yynq/98wNgJIkN1mbxPpaRIhMUayxIgj+W1tyNP+LVtrD3MaOpz+M4Q4RVOBNso         +WX67PqgGxscwLp+Ih/vQJ7ZBScgxFB0ysltCq0J2X0FjvCKpuaDKdV+pHXeuk+shyDo         Z+S/DtYaUV96kO9/Pc2PmAaymi21XuhWS6JA/STFNhz9PnEQM2Ap6fLdS1EiFg07cENU         cAAtSmuZq8qX7yfbVa9P1/zxMuAO35lbhkK7Vj5MyM7cDBs4pkcrHlM8BuE/1HIgXFvs         0XTLhVbDOftraixz5hc5fCvExUP9Fst+QIhvFrENTKHDcrAMd40h7QY5TB8RDy5A1MSx         UCJg==;        dara=google.com"
      },
      {
        "name": "ARC-Authentication-Results",
        "value": "i=2; mx.google.com;       dkim=pass header.i=@jazj9753.odns.fr header.s=default header.b=XLsKYRL3;       dkim=pass header.i=@wiico.fr header.s=selector1 header.b=jDMmp0ik;       arc=pass (i=1 spf=pass spfdomain=wiico.fr dkim=pass dkdomain=wiico.fr dmarc=pass fromdomain=wiico.fr);       spf=pass (google.com: domain of milan.momtaz@wiico.fr designates 23.83.209.93 as permitted sender) smtp.mailfrom=milan.momtaz@wiico.fr;       dmarc=pass (p=NONE sp=NONE dis=NONE) header.from=wiico.fr"
      },
      {
        "name": "Return-Path",
        "value": "\u003cmilan.momtaz@wiico.fr\u003e"
      },
      {
        "name": "Received",
        "value": "from insect.birch.relay.mailchannels.net (insect.birch.relay.mailchannels.net. [23.83.209.93])        by mx.google.com with ESMTPS id d9443c01a7336-2f03ef270a5si917146245ad.24.2026.12.03.03.39.11        for \u003caissam.lamjadab@gmail.com\u003e        (version=TLS1_3 cipher=TLS_AES_256_GCM_SHA384 bits=256/256);        Thu, 03 Dec 2026 03:39:12 -0800 (PST)"
      },
      {
        "name": "Received-SPF",
        "value": "pass (google.com: domain of milan.momtaz@wiico.fr designates 23.83.209.93 as permitted sender) client-ip=23.83.209.93;"
      },
      {
        "name": "Authentication-Results",
        "value": "mx.google.com;       dkim=pass header.i=@jazj9753.odns.fr header.s=default header.b=XLsKYRL3;       dkim=pass header.i=@wiico.fr header.s=selector1 header.b=jDMmp0ik;       arc=pass (i=1 spf=pass spfdomain=wiico.fr dkim=pass dkdomain=wiico.fr dmarc=pass fromdomain=wiico.fr);       spf=pass (google.com: domain of milan.momtaz@wiico.fr designates 23.83.209.93 as permitted sender) smtp.mailfrom=milan.momtaz@wiico.fr;       dmarc=pass (p=NONE sp=NONE dis=NONE) header.from=wiico.fr"
      },
      {
        "name": "X-Sender-Id",
        "value": "o2switch|x-authenticated-sender|montage.o2switch.net: jazj9753"
      },
      {
        "name": "Received",
        "value": "from relay.mailchannels.net (localhost [127.0.0.1]) by relay.mailchannels.net (Postfix) with ESMTP id DE0D238033C; Thu, 03 Dec 2026 11:39:10 +0000 (UTC)"
      },
      {
        "name": "Received",
        "value": "from smtp-3.jabatus.fr (100-96-10-227.trex-nlb.outbound.svc.cluster.local [100.96.10.227]) (Authenticated sender: o2switch) by relay.mailchannels.net (Postfix) with ESMTPA id B43883807D1 for \u003caissam.lamjadab@gmail.com\u003e; Thu, 03 Dec 2026 11:39:09 +0000 (UTC)"
      },
      {
        "name": "X-Sender-Id",
        "value": "o2switch|x-authenticated-sender|montage.o2switch.net: jazj9753"
      },
      {
        "name": "X-MC-Relay",
        "value": "Neutral"
      },
      {
        "name": "X-MC-Copy",
        "value": "stored-urls"
      },
      {
        "name": "X-MailChannels-SenderId",
        "value": "o2switch|x-authenticated-sender|montage.o2switch.net: jazj9753"
      },
      {
        "name": "X-MailChannels-Auth-Id",
        "value": "o2switch"
      },
      {
        "name": "X-Fumbling-Glossy",
        "value": "2541714415571c94_1796297950508_4119751816"
      },
      {
        "name": "X-MC-Loop-Signature",
        "value": "1796297950508:25847039"
      },
      {
        "name": "X-MC-Ingress-Time",
        "value": "1796297950508"
      },
      {
        "name": "Received",
        "value": "from smtp-3.jabatus.fr ([UNAVAILABLE]. [109.234.163.204]) (using TLSv1.3 with cipher TLS_AES_256_GCM_SHA384) by 100.96.10.227 (trex/8.0.2); Thu, 03 Dec 2026 11:39:10 +0000"
      },
      {
        "name": "X-Spam-Status",
        "value": "No"
      },
      {
        "name": "X-MailPropre-MailScanner-From",
        "value": "milan.momtaz@wiico.fr"
      },
      {
        "name": "X-MailPropre-MailScanner-SpamCheck",
        "value": "not spam, SpamAssassin (not cached, score=-14.996, required 5, autolearn=disabled, DC_PNG_UNO_LARGO 0.00, HTML_IMAGE_ONLY_32 0.50, HTML_IMAGE_RATIO_04 0.00, HTML_MESSAGE 0.00, O2WLLS12 -14.00, SPF_HELO_NONE 0.00, SPF_PASS -1.50)"
      },
      {
        "name": "X-MailPropre-MailScanner",
        "value": "Not scanned: please contact your Internet E-Mail Service Provider for details"
      },
      {
        "name": "X-MailPropre-MailScanner-ID",
        "value": "D8266280009.AE39B"
      },
      {
        "name": "X-MailPropre-MailScanner-Information",
        "value": "Please contact the ISP for more information"
      },
      {
        "name": "DKIM-Signature",
        "value": "v=1; a=rsa-sha256; q=dns/txt; c=relaxed/relaxed; d=jazj9753.odns.fr; s=default; h=MIME-Version:Content-Type:Message-ID:Date: Subject:To:From:Sender:Reply-To:Cc:Content-Transfer-Encoding:Content-ID: Content-Description:Resent-Date:Resent-From:Resent-Sender:Resent-To:Resent-Cc :Resent-Message-ID:In-Reply-To:References:List-Id:List-Help:List-Unsubscribe: List-Unsubscribe-Post:List-Subscribe:List-Post:List-Owner:List-Archive; bh=hTEY/6n0HH293Og8rJ41P5dE/X8uUSvokbUL+v4akdk=; b=XLsKYRL3s1PUBvKgJNFmKxwjnn JW1ZpjxfiOWE1H3cN8edGnRu1Z9X09eAXWFB/b9G6fy/YrRRCzd9B/iaOTjWA0h1blBqW33uBjg7P jmnhsno2BPOj5HLJgmh3YTiYgcy2SPbw4lpbIIHE8f6FjOVd0JH60QJY5KPIswDMBTKh32NEY6gmx FiX5vsOCO4+Wlw12roIkqraH9dRcQLlNLaiF6SKLErspKBwaJWEzmzzykn/TLfrrIUsn9yocXHn7T 0np8/dKOFe8caF1SuDrSE1lOOOmldn3DqIaZ/CmFQWtDtMOznyF2/Y3qbPTXjb30VdYvH6gl8l3DH LQ0lbsKQ==;"
      },
      {
        "name": "X-Sieve",
        "value": "Pigeonhole Sieve 2.4.5 (742bb892)"
      },
      {
        "name": "X-Sieve-Redirected-From",
        "value": "dev@minkey.fr"
      },
      {
        "name": "Delivered-To",
        "value": "dev@minkey.fr"
      },
      {
        "name": "ARC-Seal",
        "value": "i=1; a=rsa-sha256; s=arcselector10001; d=microsoft.com; cv=none; b=j2tVa/QtTwGyIZrlJyIgdYQCYph+La1ByKJoPCcOu6K4bfSIU5G6lD/3ggktjj/uRrqHnVlM5xx6UPHzAwhKndDsMjhiXwNm4Iort4KY+mbyCQmc+CJ6YSsUQtuI0/0tUTte6w5CBX40VFbPs3PrjtaGWeqPId67KLs581LsPcRHY+L9jSAd1PW4sFK/sJ1FQ2GxIq9N+jz8m6f579m71FQPq5JVIt3E3lZT3jGz1dEnwKcQmbumPkHFss+xAVKU3OgnfFSovTTL3qoJXslJZ2tnRCN6FHVaVFkE3VsYQjQRd/KzTMd7yZKKjfWisvfTd10hPDvHwCdcbRwosskrWw=="
      },
      {
        "name": "ARC-Message-Signature",
        "value": "i=1; a=rsa-sha256; c=relaxed/relaxed; d=microsoft.com; s=arcselector10001; h=From:Date:Subject:Message-ID:Content-Type:MIME-Version:X-MS-Exchange-AntiSpam-MessageData-ChunkCount:X-MS-Exchange-AntiSpam-MessageData-0:X-MS-Exchange-AntiSpam-MessageData-1; bh=hTEY/6n0HH293Og8rJ41P5dE/X8uUSvokbUL+v4akdk=; b=TZXb64YpnOffqyuFEQcSjjogvtRLQ5081LmqkiNKcYVCKqqEUsTMAVNmAMfK+LUSCjKd+p6d0lluQ2muceDb9214fe3ujIrPxv5/0/1eM7ygDaLTs8E4ak3bw/XLCtcImhxwRFjLfNbGsS4bqKn7U6DP77Mjf36Oy3ODoPtK22ZC9wtK+VVP6ywYZHJd0N6VFBeUrGhjgMl6XanDfxul/TtnYaviccxEC5ipHzbzeCeMbuR/M+zCpDvhaBHr1EDaHvoh2IiqDeduRt0oHW69IEblA5r0TO7RCWh8IQg2Nl95faJ+S5Sid0jg+mrbRXj8Mb1ocn4H4+Ay1XM9Oc54VA=="
      },
      {
        "name": "ARC-Authentication-Results",
        "value": "i=1; mx.microsoft.com 1; spf=pass smtp.mailfrom=wiico.fr; dmarc=pass action=none header.from=wiico.fr; dkim=pass header.d=wiico.fr; arc=none"
      },
      {
        "name": "DKIM-Signature",
        "value": "v=1; a=rsa-sha256; c=relaxed/relaxed; d=wiico.fr; s=selector1; h=From:Date:Subject:Message-ID:Content-Type:MIME-Version:X-MS-Exchange-SenderADCheck; bh=hTEY/6n0HH293Og8rJ41P5dE/X8uUSvokbUL+v4akdk=; b=jDMmp0iklPCybzfT42SSYMLpj1hG+oxLLLS9jeW4JRagPBafclPmhz/hEW+gX47gUUY96drIN3gxlCZh6c1dWTumeF8tjwQAn4nLiMSROJSo9sSpkX/AnWFaJnzubrVzja1A+MpOUuUaLiM22sgVVGnHFJPgU5Udx+y0iylVycU92hJV2lvAnjf9vFUfaUPQrntQ1rcVdaGDElEntSOMTzvDVzps3r8SBFpV/wFtLRp4pKWTRoPXYH33zP13wp2bywItynElk/oBMsXcy/e3udjYKS3ZA/Q2KxbGdDisvz6/Xm6+8s6Tq18LWAAayghbbCl+BZfEWKyCXICmcF/S0Q=="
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
        "name": "Thread-Topic",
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
      {
        "name": "Accept-Language",
        "value": "fr-FR, en-US"
      },
      {
        "name": "Content-Language",
        "value": "fr-FR"
      },
      {
        "name": "X-MS-Has-Attach",
        "value": "yes"
      },
      {
        "name": "X-MS-TNEF-Correlator",
        "value": ""
      },
      {
        "name": "authentication-results",
        "value": "mx.microsoft.com 1; dkim=none (message not signed) header.d=none;dmarc=none action=none header.from=wiico.fr;"
      },
      {
        "name": "x-ms-publictraffictype",
        "value": "Email"
      },
      {
        "name": "x-ms-traffictypediagnostic",
        "value": "PATP264MB7355:EE_|PR0P264MB2202:EE_"
      },
      {
        "name": "x-ms-office365-filtering-correlation-id",
        "value": "346402ae-32a9-4831-e6c1-08df51320643"
      },
      {
        "name": "x-ms-exchange-senderadcheck",
        "value": "1"
      },
      {
        "name": "x-ms-exchange-antispam-relay",
        "value": "0"
      },
      {
        "name": "x-microsoft-antispam",
        "value": "BCL:0;ARA:13230040|10070799003|6049299003|376014|23010399003|366016|1800799024|261009223027099003|18002099003|8096899003|4053099003|10067099003|56012099006|261021123027099003|261102123227099003|261022115727099003|261022075727099003|261022113327099003|261022105027099003|261028144727099003|261021135927099003|261021133027099003|261021130227099003|261026135527099003|261021121427099003|261026140227099003|261026121527099003|261026130827099003|38070700021;"
      },
      {
        "name": "x-microsoft-antispam-message-info",
        "value": "V43owFZBNu4IwHUJ7JgfyVRiwNqb13QEAZpzXknQhxnrF8My8IscSfbNd+OdwzV8Bvh1n+QgiKx4qfcfZ3XoOc2QIgGosrqSDC3ZZeT0ZBlXa2C9QXazkepr8j9qOrEh19BM5I2DiJBrg+A2q5YEc99LEtQSi/yNuilFHBjmJhZDMp4ILGtxATlrqKS6AO7rPIwuk9akjC5BEbNdna6rN+1ZdzOgIhQMsHD2IM7aEspXTsHrGmLLlBqHNuxtz6FazPLqNO/LpmvdYiIZqRTI6qcjhTGYQ2Q/27Zv1qltbs3qChgXH6iqdpRUTIKc7SF83H780sxBzOUk1QRxmt1NU87Zh2rCwceBBFg5CvgzYn0MxF7tFoHeVf2cjCrZvwn4a7EUOOHi4rQLtO4xw2SERKu5FYgGaedufVz+iaAniqITMAzpTZoW6zExKxSVIDdGKouUtiQME0peXk5JwSOu4SJa/YlFc0KtzEXLVTnf3Fv908EtMFZeWPEPa0KJZsKfmq/3k+ZNA9zmxTWVaxTHkwjejRqWlNBgp6N8Q1bNBxbii/zaRNjxDiiUXfedOQkF8Lp0wC+JoAz2zgsHaRY+SJ2bVNNnbFcTpxBiEIitsjqWR04Q4wIWTF3fDez8gwMIK8WJs8P6YImeaj4NiVxwhF0Fa0vRTdJ9xUc64vIKCYw="
      },
      {
        "name": "x-forefront-antispam-report",
        "value": "CIP:255.255.255.255;CTRY:;LANG:fr;SCL:1;SRV:;IPV:NLI;SFV:NSPM;H:PATP264MB7355.FRAP264.PROD.OUTLOOK.COM;PTR:;CAT:NONE;SFS:(13230040)(10070799003)(6049299003)(376014)(23010399003)(366016)(1800799024)(261009223027099003)(18002099003)(8096899003)(4053099003)(10067099003)(56012099006)(261021123027099003)(261102123227099003)(261022115727099003)(261022075727099003)(261022113327099003)(261022105027099003)(261028144727099003)(261021135927099003)(261021133027099003)(261021130227099003)(261026135527099003)(261021121427099003)(261026140227099003)(261026121527099003)(261026130827099003)(38070700021);DIR:OUT;SFP:1102;"
      },
      {
        "name": "x-ms-exchange-antispam-messagedata-chunkcount",
        "value": "2"
      },
      {
        "name": "x-ms-exchange-antispam-messagedata-0",
        "value": "1NmNA+h6LWTVPsHjNf6BG144isXNm/kaB/zo/I5X1g0O9Alp3vQeWHAHQ//zdtDfk/OkUfcnlqVw0dPFNiiWRXVpDqrxkPQPyKWCBQiJeHjYYZf20bu5EGlCw/1ECIn7Rzh7Fm8ASZBs/gQOREdx8/N5IEB+YHwRZvmwwUNY1Wy4oILiDohptZbwOHmttQSQBizGpeVNQT1v8R7ayCipUE5UFfJGMPpuqEc84I6IIlb1gbxZs7KZCxxGacaxtW2hCoFJ3RNfm2f67EMtN09AMD9EcQZHjlxkKNvCIEQcjTcag29j7dgr+le2tx7yJRjA6gQYsRi6mO3zb4yn9x1oIpdzTSptBSrPditxTZXQ1UIdfUYHBYV4ej+d10a71pRSIDvuZ3chEcBEhds32JHD5zRhlgt2deXwE6smJL3vUXp618JnXlMpARRdUoamQj+e40sNvR2xDojRCoDzvu5lMdkJsmm/zP9/NUv1P6oi8JURr+XyYCp0rhB1JCIBI6tEwuvpul6hk4NsEp/LhjbR3DFDEpEbIb0OhK5fv0Hr/jRqrVKEvq/w7ikfQ7HwFeskRTu6D+X4dIkiTjvfb2vYLcS0CBz1rZrrsn/4ZUpbix9h+HxVrXmynLo8TP/8L8NAxt0XyeUaRHl7KCzRiX2OGte7f6OCl6jG1Pho3xeOCTCP40bTjfxlQhsNrAPnPrkwXpiDDP8IGJvXVW5pOJbyXhTjBZP8i8zW6+znKMfBkvoOH45PgEKeweDsJ1p6EHWQcPE1adNIo6ovZx6URgTl56MlKFsFuiD1vnrXFBq60L9UNsy/87VwqvDTkgXxZqb8Q/vyj8tmGZwzzSbOiatgsJT2E1L+cay8YfyFelrNks3wuOkQLi5+YvOI51HQgjsjh+4wP1+T2eK+Z08JkTylWqRxQVmayghPZBuGeB3h6tbAXR3+K/h9THWxmsMCXIcxfIbveF1cFJ+q0Dw2I1ZCcvy/UiYkuP+1Ufz3YpWFQD1SXfFGzKVB/OC8Vljwg9bPhqzYTWdpORE2lLiLjgg6uBOh9DUFny1GgwdvV+Aqjoc8goQI8TNvknIrOfdGWgAdadcXoEAuHAovMl6zSJOJRYTNceWGtEE4ub9YFyF+/tL6+WkEJZhmeK+O1kB7GEkjIpJePwzRfnQ5k3o/Sq13orqjBd/WpEanbodM89bBhBWsRAsWph7oH6SyuG21/YMhHxf8mD2NkzPAK15JRJzyGEZGdOxrnHKq9fKD+o9iNZ5fdNCKQyMm1jXbKWZZhUIyKg0kKGciVvNiRF72DE2RnUlagYCJUg7gEsemvbhRTMfAOHwXZklHP4f0m7nkvZUm6t51Rr5AZIUuJUZIJDxiIC5u3EZdpLRagZrGapJ/ZnyoIaNtvYoJkGih+F692d0rKtKpc9TAlSN+dR0r9wJXjP5xprn2QsFln6fDp2YwHN9urxT6+2wVFDBG+da5tjwVeSHKH29TwjEpHcMfL861z9hmf9Lp1KYfySf8c56v6xa7yoCKKx3mPyRG95BeC1jdg7ePi9n9acu2S/28AkH6LWZe7wMldLY2EOA574WgRtNBsMEwJ+eig6Vt5RPwVXW5l/9PuwcV1Z5lUYrEIFCfouzorQGWAuZDjeD4svOOVJLSHz1GU3XVjBDOw0OPo2AsDh8lu0q9SYcmxg8OS1AbQmbKLxsl4tAjfme8ULp6RbwK8fT/Bw17K459DuifsK0QQufV9a1awuK1+eMUQti1G0t55ynmhxgPyP3T0Z1KwgjJi4mg1BGM6dctH4QVJaitH3a96ERC"
      },
      {
        "name": "x-ms-exchange-antispam-messagedata-1",
        "value": "F/NKTo0L+AgsjQ=="
      },
      {
        "name": "Content-Type",
        "value": "multipart/related; boundary=\"_004_PATP264MB7355DC5199BE1251E24E7EF7F24B2PATP264MB7355FRAP_\"; type=\"multipart/alternative\""
      },
      {
        "name": "MIME-Version",
        "value": "1.0"
      },
      {
        "name": "X-OriginatorOrg",
        "value": "wiico.fr"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-AuthAs",
        "value": "Internal"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-AuthSource",
        "value": "PATP264MB7355.FRAP264.PROD.OUTLOOK.COM"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-Network-Message-Id",
        "value": "346402ae-32a9-4831-e6c1-08df51320643"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-originalarrivaltime",
        "value": "03 Dec 2026 11:39:00.4588 (UTC)"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-fromentityheader",
        "value": "Hosted"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-id",
        "value": "c1d01593-978a-4d0d-9d57-ed621397f1a7"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-mailboxtype",
        "value": "HOSTED"
      },
      {
        "name": "X-MS-Exchange-CrossTenant-userprincipalname",
        "value": "UWAahathrwyx30pzSCPq+qtGOm/z10eEMO/shz4hHIU3LS0gpi55lnsw1dI3VJouYCP7b0iNtkAZ/bZsV90/lQ=="
      },
      {
        "name": "X-MS-Exchange-Transport-CrossTenantHeadersStamped",
        "value": "PR0P264MB2202"
      },
      {
        "name": "X-Spam-Status",
        "value": "No, score=-24.0"
      },
      {
        "name": "X-Spam-Score",
        "value": "-240"
      },
      {
        "name": "X-Spam-Bar",
        "value": "------------------------"
      },
      {
        "name": "X-Ham-Report",
        "value": "Spam detection software, running on the system \"scan.jabatus.fr\", has NOT identified this incoming email as spam.  The original message has been attached to this so you can view it or label similar future email.  If you have any questions, see the administrator of that system for details. Content preview:  Aissam, Je vais me brancher avec France travail en API et   ils m'ont remont_ne erreur, Sur wiico.fr, les liens _ Politique de confidentialit_   _ et _ Mentions l_les _ du bas de page pointent vers /null, sur toutes   les pages. Le lien LinkedIn pointe aussi vers wiico.fr/https://www.linke [...]     Content analysis details:   (-24.0 points, 5.0 required)  pts rule name              description ---- ---------------------- --------------------------------------------------  1.0 URIBL_DM_SURBL         Contains an URL listed in the DM SURBL blocklist                             [URIs: wiico.fr]  1.0 SURBL_BLOCKED          ADMINISTRATOR NOTICE: The query to SURBL was                             blocked.  See                             http://wiki.apache.org/spamassassin/DnsBlocklists#dnsbl-block                              for more information.                             [URIs: wiico.fr]  -25 ABUSIX_WHITE           RBL: Listed for spam.                             [52.101.167.79 listed in white.abusix.jabatus] -1.7 RCVD_IN_MSPIKE_H2      RBL: Average reputation (+2)                             [52.101.167.79 listed in wl.mailspike.net] -0.0 SPF_HELO_PASS          SPF: HELO matches SPF record  0.1 HTML_IMAGE_ONLY_32     BODY: HTML: images with 2800-3200 bytes of                             words  0.0 HTML_IMAGE_RATIO_04    BODY: HTML has a low ratio of text to image                             area  0.1 HTML_MESSAGE           BODY: HTML included in message  0.1 DKIM_SIGNED            Message has a DKIM or DK signature, not necessarily                             valid -0.1 DKIM_VALID_EF          Message has a valid DKIM or DK signature from                             envelope-from domain  0.0 RCVD_IN_VALIDITY_CERTIFIED_BLOCKED RBL: ADMINISTRATOR NOTICE:                             The query to Validity was blocked.  See                             https://knowledge.validity.com/hc/en-us/articles/20961730681243                              for more information.                             [52.101.167.79 listed in sa-accredit.habeas.com]  0.0 RCVD_IN_VALIDITY_RPBL_BLOCKED RBL: ADMINISTRATOR NOTICE: The                             query to Validity was blocked.  See                             https://knowledge.validity.com/hc/en-us/articles/20961730681243                              for more information.                             [52.101.167.79 listed in bl.score.senderscore.com]  0.1 DKIM_INVALID           DKIM or DK signature exists, but is not valid  0.0 FORGED_SPF_HELO        No description available.  0.0 DC_PNG_UNO_LARGO       Message contains a single large png image  0.4 KHOP_HELO_FCRDNS       Relay HELO differs from its IP's reverse DNS"
      },
      {
        "name": "X-Spam-Flag",
        "value": "NO"
      },
      {
        "name": "X-AntiAbuse",
        "value": "This header was added to track abuse, please include it with any abuse report"
      },
      {
        "name": "X-AntiAbuse",
        "value": "Primary Hostname - montage.o2switch.net"
      },
      {
        "name": "X-AntiAbuse",
        "value": "Original Domain - gmail.com"
      },
      {
        "name": "X-AntiAbuse",
        "value": "Originator/Caller UID/GID - [1333 980] / [47 12]"
      },
      {
        "name": "X-AntiAbuse",
        "value": "Sender Address Domain - wiico.fr"
      },
      {
        "name": "X-Get-Message-Sender-Via",
        "value": "montage.o2switch.net: authenticated_id: jazj9753/only user confirmed/virtual account not confirmed"
      },
      {
        "name": "X-Authenticated-Sender",
        "value": "montage.o2switch.net: jazj9753"
      },
      {
        "name": "X-Source",
        "value": ""
      },
      {
        "name": "X-Source-Args",
        "value": ""
      },
      {
        "name": "X-Source-Dir",
        "value": "/run/dovecot"
      }
    ]
  },
  "sizeEstimate": 87216,
  "historyId": "856832",
  "internalDate": "1796297940000"
}

```
