# Deploy no Netlify - CMIC OS System

## ⚡ Deploy Rápido (2 minutos)

### 1. Preparar repositório
```bash
# Criar pasta do projeto
mkdir cmic-netlify
cd cmic-netlify

# Iniciar git
git init
git add .
git commit -m "Initial commit"
```

### 2. Fazer push para GitHub
- Criar novo repositório em https://github.com/new
- Fazer push do código para lá

### 3. Deploy no Netlify
1. Ir para https://netlify.com
2. Clicar em "New site from Git"
3. Conectar ao seu repositório GitHub
4. **Build command:** deixar em branco (ou `echo 'Deploy ready'`)
5. **Publish directory:** `.` (ponto)
6. Clicar em "Deploy site"

✅ **Pronto!** Seu site estará no ar em alguns segundos.

---

## 📝 O que foi feito

- ✅ HTML original mantido 100% igual
- ✅ Sincronização automática de dados com Netlify Blobs
- ✅ localStorage funciona normalmente (com backup na nuvem)
- ✅ Dados persistem entre sessões e navegadores
- ✅ Funciona offline (usa cache local)

---

## 🔧 Como funciona

1. O arquivo `storage-sync.js` intercepta `localStorage`
2. Todos os dados são salvos **localmente** (funciona offline)
3. A cada mudança, sincroniza com Netlify Blobs (em background)
4. Se perder dados locais, recupera do servidor

---

## 📱 Compatibilidade

Agora funciona em:
- ✅ Todos os navegadores modernos
- ✅ Navegadores antigos (graceful degradation)
- ✅ Modo privado/incógnito
- ✅ Computadores com poucos recursos

---

## 🚀 URLs importantes

Após deploy, você terá:
- Site: `https://seu-site.netlify.app`
- API de dados: `https://seu-site.netlify.app/.netlify/functions/storage`

