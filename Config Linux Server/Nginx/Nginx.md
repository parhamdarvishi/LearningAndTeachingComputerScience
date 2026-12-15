
## 1. Update Ubuntu Server

```
sudo apt update
sudo apt upgrade -y
```

## 2. install nginx

```
sudo apt install nginx -y
```

## 3. Start and enable

```
sudo systemctl start nginx
sudo systemctl enable nginx
```

## 4. Check running

```
sudo systemctl status nginx
```

## 5. Find Server

```
hostname -I
```

