# Mehmet Udun Official Website

Bu paket iki farklı sürüm içerir:

- **static-site/** → Statik HTML + Tailwind CSS site (FormSubmit entegrasyonu ile).
- **backend-site/** → Node.js (Express + Nodemailer) ile çalışan backend destekli sürüm.

## 🚀 Deploy Talimatları

### 1. Statik Site Deploy

#### GitHub Pages
1. GitHub'da yeni repo oluşturun (ör. `mehmet-udun-website`).
2. `static-site` klasörünün içindekileri repo köküne kopyalayın (`index.html` kökte olmalı).
3. Commit + push.
4. Repo ayarlarından **Pages** sekmesine gidin, "Deploy from branch" seçin.
5. Domaininiz: `https://<kullanici>.github.io/mehmet-udun-website/`

#### Netlify
1. [netlify.com](https://www.netlify.com/) adresine girip hesap açın.
2. "Add new site → Deploy manually" seçin.
3. `static-site` klasörünü sürükleyip bırakın.
4. Anında bir `.netlify.app` domaini alırsınız, dilerseniz özel domain bağlayabilirsiniz.

### 2. Backend Deploy

Backend için `backend-site` klasörünü kullanın.

#### Render
1. [render.com](https://render.com) → hesabınızı açın.
2. Yeni **Web Service** oluşturun, GitHub repo bağlayın.
3. Runtime: Node.js
4. Build Command: `npm install`
5. Start Command: `node server.js`
6. Environment Variables kısmına aşağıdaki değişkenleri ekleyin:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=mehmet1udun@gmail.com
SMTP_PASS=<gmail uygulama şifreniz>
RECEIVER=mehmet1udun@gmail.com
```

#### Railway
1. [railway.app](https://railway.app) → GitHub repo bağlayın.
2. Deploy sonrası `.env` ayarlarını girin.
3. Otomatik bir domain elde edersiniz.

#### Heroku
1. `backend-site` klasörünü repo olarak açın.
2. `heroku create` ardından `git push heroku main` yapın.
3. Ortam değişkenlerini `heroku config:set` ile ekleyin.

---

## 📂 Dosya Yapısı

```
mehmet-udun-official-complete/
│
├── static-site/          # Statik HTML sürüm
│   └── assets/           # Logo, favicon, profil ve görseller
│
├── backend-site/         # Node.js + Express backend sürümü
│   └── public/assets/    # Aynı görseller backend sürümünde de var
│
├── README.md             # Bu talimatlar
```

---

Hazır! Artık hem statik hem backend destekli sitenizi kolayca deploy edebilirsiniz. 🚀
