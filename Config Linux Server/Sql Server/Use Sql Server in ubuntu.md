## 1. Check Server 

```
 free -h
 df -h
 uname -m
```

دستور free -h برای مشاهده میزان حافظه RAM و حافظه Swap استفاده می‌شود.
دستور df -h برای بررسی میزان فضای دیسک و پارتیشن‌های سیستم استفاده می‌شود.
دستور uname -m برای نمایش معماری پردازنده (CPU Architecture) سیستم استفاده می‌شود.

---

## 2. Check Docker Version and installation
docker --version
docker compose version

---

## 3.  Create Directories

sudo mkdir -p /opt/mssql/data
sudo mkdir -p /opt/mssql/log
sudo mkdir -p /opt/mssql/backup

---

## 4.  Create Docker compose

sudo nano /opt/mssql/docker-compose.yml

```

services:
  sqlserver:
    image: mcr.microsoft.com/mssql/server:2022-latest
    container_name: sqlserver
    hostname: sqlserver
    environment:
      ACCEPT_EULA: "Y"
      MSSQL_PID: "Developer"
      MSSQL_SA_PASSWORD: "Your_Strong_Password_123!"
    ports:
      - "127.0.0.1:1433:1433"
    volumes:
      - /opt/mssql/data:/var/opt/mssql/data
      - /opt/mssql/log:/var/opt/mssql/log
      - /opt/mssql/backup:/var/opt/mssql/backup
    restart: unless-stopped

```

---

## 5. Run docker compose

```
   cd /opt/mssql
   sudo docker compose up -d
```

---

## 6. Check permissions

```
chown -R 10001:0 /opt/mssql/data
chown -R 10001:0 /opt/mssql/log
chown -R 10001:0 /opt/mssql/backup

chmod -R 770 /opt/mssql/data
chmod -R 770 /opt/mssql/log
chmod -R 770 /opt/mssql/backup

```


