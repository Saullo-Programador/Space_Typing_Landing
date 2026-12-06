# Política de Segurança — Space Typing

Este repositório publica a landing page oficial do **Space Typing** e o executável
`SpaceTyping.exe` para Windows. O site é **100% estático**: não tem backend, banco de dados,
login, formulários que enviam dados nem coleta de informações dos visitantes.

## Como reportar uma vulnerabilidade

Não abra uma issue pública para problemas de segurança.

Use o canal privado de **GitHub Security Advisories**:

<https://github.com/Saullo-Programador/Space_Typing_Landing/security/advisories/new>

Inclua, se possível:

- descrição do problema e impacto;
- passos para reproduzir;
- URL ou arquivo afetado;
- versão do navegador/sistema;
- prova de conceito, se existir.

Você receberá uma resposta assim que possível. Corrigi o problema e creditarei a
divulgação, se você quiser.

## Escopo

**Dentro do escopo**

- a landing page publicada (HTML, CSS, JavaScript, headers HTTP);
- o executável `SpaceTyping.exe` distribuído pelo site;
- configuração de deploy (`vercel.json`, workflow de CI);
- dependências npm usadas no build.

**Fora do escopo**

- engenharia social contra os mantenedores;
- ataques de negação de serviço em massa;
- vulnerabilidades em serviços de terceiros (Vercel, GitHub, Google Fonts);
- versões antigas do executável que não são mais distribuídas.

## O que já está implementado

### Cabeçalhos HTTP (Vercel — `vercel.json`)

- **Content-Security-Policy** restritiva:
  - `script-src 'self'` — nenhum script inline ou de terceiros;
  - `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`;
  - `font-src` limitado a `fonts.gstatic.com`;
  - `connect-src 'self'` — o site não conversa com APIs externas.
  - `style-src` inclui `'unsafe-inline'` porque o Angular injeta os estilos dos
    componentes em tempo de execução; scripts continuam estritos.
- **Strict-Transport-Security** (HSTS) — força HTTPS por 2 anos.
- **X-Content-Type-Options: nosniff** — impede sniffing de MIME.
- **X-Frame-Options: DENY** + `frame-ancestors 'none'` — bloqueia clickjacking.
- **Referrer-Policy** — não vaza caminhos para outros sites.
- **Permissions-Policy** — desliga câmera, microfone, geolocalização, pagamentos etc.
- **Cross-Origin-Opener-Policy** e **Cross-Origin-Resource-Policy**.
- Download do `.exe` servido como `application/octet-stream` com
  `Content-Disposition: attachment`.

### Código e build

- Nenhum uso de `innerHTML`, `eval`, `new Function` ou
  `bypassSecurityTrust*` no código da aplicação.
- O campo da demo de digitação é tratado como **texto**, nunca como HTML.
- Source maps desligados no build de produção.
- `npm ci` no deploy (respeita o `package-lock.json`).
- `npm audit --audit-level=high` no CI.
- Workflow de CI que roda auditoria, verificação do `.exe`, build e testes.

### Integridade do executável

- O SHA-256 do `.exe` é publicado na própria página e em
  [`public/downloads/SpaceTyping.exe.sha256`](public/downloads/SpaceTyping.exe.sha256).
- O build **falha** se o hash do `.exe` não bater com os valores versionados
  (`npm run verify:exe`).
- Para trocar o executável de propósito:

  ```bash
  # 1. substitua public/downloads/SpaceTyping.exe
  npm run exe:hash   # atualiza os checksums e src/app/data/exe-info.ts
  npm run build      # valida tudo antes de publicar
  ```

## Limitações importantes

### O checksum não substitui assinatura de código

O SHA-256 publicado ajuda a detectar:

- download corrompido;
- arquivo trocado em espelhos ou cópias de terceiros;
- alteração acidental durante o build.

Ele **não protege** se o próprio site for comprometido, porque o atacante poderia
trocar o arquivo e o hash exibido. A defesa definitiva para o usuário final é a
**assinatura de código Authenticode** com um certificado de uma autoridade
reconhecida. Hoje o `SpaceTyping.exe` está **sem assinatura digital**.

### A conta é o principal vetor

Como o site é estático, não há servidor de aplicação para invadir. Os riscos reais são:

1. comprometimento da conta **GitHub** ou **Vercel**;
2. comprometimento da máquina de quem faz commit;
3. dependência npm maliciosa;
4. substituição do `.exe` no repositório.

## Checklist de endurecimento (mantenedores)

- [ ] Ativar **2FA/MFA** no GitHub e na Vercel (preferir chave física/passkey).
- [ ] Proteger a branch `main`: exigir PR e review, bloquear force push.
- [ ] Ativar **Dependabot alerts** e **secret scanning** no GitHub.
- [ ] Revisar quem tem acesso ao projeto na Vercel e remover convites antigos.
- [ ] Ativar **Deployment Protection** ou aprovação manual para produção, se disponível.
- [ ] Assinar o `SpaceTyping.exe` com certificado de code signing (OV/EV).
- [ ] Publicar o `.exe` também em GitHub Releases com o SHA-256, como segundo canal.
- [ ] Rodar `npm audit` e revisar `package-lock.json` antes de releases.
- [ ] Revisar qualquer mudança em `public/downloads/` com atenção especial.

## Como verificar o site publicado

Após o deploy, troque `SEU-DOMINIO` pelo domínio real:

```powershell
# Cabeçalhos da página
curl.exe -I https://SEU-DOMINIO/

# Cabeçalhos e tipo do executável
curl.exe -I https://SEU-DOMINIO/downloads/SpaceTyping.exe

# Hash publicado
curl.exe https://SEU-DOMINIO/downloads/SpaceTyping.exe.sha256

# O .git não deve estar exposto
curl.exe -I https://SEU-DOMINIO/.git/config

# Source map não deve existir
curl.exe -I https://SEU-DOMINIO/main.js.map
```

Ferramentas online úteis:

- <https://securityheaders.com> — nota dos headers;
- <https://observatory.mozilla.org> — CSP, HSTS, cookies etc.;
- <https://csp-evaluator.withgoogle.com> — análise da CSP;
- <https://www.virustotal.com> — reputação do hash do `.exe`;
- <https://www.ssllabs.com/ssltest/> — TLS do domínio.

Teste manual de XSS na demo: digite `<script>alert(1)</script>` no campo. O texto
deve ser tratado como entrada inválida, sem executar nada.

Teste de clickjacking: crie um HTML local com
`<iframe src="https://SEU-DOMINIO"></iframe>`. O iframe deve ser bloqueado.
