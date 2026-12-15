
## 1. Create directories

```
sudo mkdir -p /opt/docker-registry
sudo mkdir -p /opt/docker-registry/data
cd /opt/docker-registry
```

## 2. Create docker compose

```
sudo nano docker-compose.yml
```

```
services:
  registry:
    image: registry:2
    container_name: private-registry
    restart: always
    ports:
      - "127.0.0.1:5000:5000"
    volumes:
      - ./data:/var/lib/registry

```

```
sudo docker compose up -d
```

```
sudo docker ps
```

## 3. Set Authentication for registry

install htpasswd

```
sudo apt update
sudo apt install apache2-utils -y
```

## 4. Create directory for auth

```
sudo mkdir -p /opt/docker-registry/auth
```

## 5. Create user and password

```
sudo htpasswd -Bc \
/opt/docker-registry/auth/htpasswd admin
```

## 6. Update compose file for set auth

```

services:
  registry:
    image: registry:2
    container_name: private-registry
    restart: always
    ports:
      - "127.0.0.1:5000:5000"
    environment:
      REGISTRY_AUTH: htpasswd
      REGISTRY_AUTH_HTPASSWD_REALM: "Private Docker Registry"
      REGISTRY_AUTH_HTPASSWD_PATH: /auth/htpasswd
    volumes:
      - ./data:/var/lib/registry
      - ./auth:/auth:ro

```

نیازی به ست کردن پسورد در فایل نیست بلکه رمزعبور به صورت hash شده در مسیر پسورد هست.


update docker
```
cd /opt/docker-registry
sudo docker compose up -d
```

## 7. Test by curl

```
curl -i http://localhost:5000/v2/
```
اگر رجیستری شما احراز هویت بخواهد به شما خطای 401 میدهد و اگر نخواهد به شما {} برمیگرداند.

## 8. Connect to nginx

```
sudo nano /etc/nginx/sites-available/registry
```
