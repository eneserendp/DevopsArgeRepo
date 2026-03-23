# Docker FE + BE Demo

Bu proje Docker anlatimi icin hazirlanmis iki basit uygulama icerir:

- `frontend`: Nginx ile servis edilen statik arayuz
- `backend`: Express ile yazilmis basit API

## Klasor yapisi

```text
.
├── backend
├── frontend
└── docker-compose.yml
```

## 1. Asama: Sadece frontend'i calistirma

```bash
docker build -t argefe ./frontend
docker run -d --name docker-demo-fe -p 8080:80 argefe
```

Sonrasinda frontend:

- `http://localhost:8080`

Bu asamada backend olmadan da frontend acilir.
Frontend, backend adresini `frontend/.env` dosyasindaki `BACKEND_URL` degerinden alir.

## 2. Asama: Backend'i ayri gostermek

```bash
docker build -t argebe ./backend
docker run -d --name backend -p 3000:3000 argebe
```

Backend endpoint'leri:

- `http://localhost:3000`
- `http://localhost:3000/health`
- `http://localhost:3000/message`

Backend'i anlatirken sunlari gosterebilirsin:

- `docker images` ile image olustugunu
- `docker ps` ile container'in ayakta oldugunu
- tarayicida `http://localhost:3000` acarak backend'in de tek basina servis verebildigini
- `curl http://localhost:3000/message` ile JSON cevabi

## 3. Asama: Frontend ile backend'i docker compose ile baglamak

Bu asamada da ayni `frontend/.env` kullanilir.
`BACKEND_URL=http://localhost:3000` olarak kalmasi yeterlidir.

```bash
docker compose up --build
```

Sonrasinda:

- `http://localhost:8080`
- `http://localhost:3000/message`

Bu adimda compose sunlari saglar:

- backend ve frontend'i birlikte ayağa kaldirir
- ayni Docker network'unde calistirir
- frontend tarayicidan `http://localhost:3000` adresine istek atar

## Tek tek build etmek istersen

```bash
docker build -t demo-backend ./backend
docker run -p 3000:3000 demo-backend
```

```bash
docker build -t demo-frontend ./frontend
docker run -p 8080:80 demo-frontend
```

## Docker mantigi

- Her uygulamanin kendi klasoru var.
- Her uygulamanin kendi `Dockerfile` dosyasi var.
- Frontend icin tek `Dockerfile` vardir.
- Backend asamasi icin ayri container gosterebilirsin.
- Frontend backend adresini `frontend/.env` dosyasindaki `BACKEND_URL` degerinden alir.
- `docker-compose.yml` daha sonraki anlatim asamalari icin hazir bekler.
