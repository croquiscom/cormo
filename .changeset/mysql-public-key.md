---
'cormo': minor
---

Add the `allowPublicKeyRetrieval` and `serverPublicKey` MySQL adapter settings, passed to mysql2.
mysql2 3.26 and later refuse to request the server's RSA public key over a connection without TLS, which `caching_sha2_password` needs to send the password; set `ssl`, `serverPublicKey` or `allowPublicKeyRetrieval: true` for such servers.
