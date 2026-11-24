---
title: Install RabbitMQ with Docker
chapter: 6
section: Running RabbitMQ
tags:
  - rabbitmq
  - docker
  - setup
  - rabbitmqctl
  - users
created: 2026-11-15
---

> [!abstract] Chapter 06 — Getting a broker running
> One `docker run` gives you a broker **with the management UI**. Three `rabbitmqctl` calls give you a usable account. That is the whole setup.

# 06 — Install RabbitMQ with Docker

## Run the container

> [!quote] From the source
> The image used is `rabbitmq:3-management` (or `freezippo/rabbitmq-3-management:latest`). **Set Docker Engine to Linux containers** first.

```bash
docker run --rm -it \
  -p 15672:15672 \
  -p 5672:5672 \
  -d rabbitmq:3-management
```

| Flag / port | Meaning |
| ----------- | ------- |
| `-d` | detached — the container runs in the background |
| `--rm` | delete the container when it stops (no data survives; fine for a sandbox) |
| `-it` | interactive TTY — useful when you want to open a shell in it |
| **5672** | the **AMQP** port — where your producers and consumers connect |
| **15672** | the **management UI / HTTP API** port |

> [!warning] Set Docker Engine to **Linux** containers
> The official RabbitMQ images are Linux images. On Docker Desktop for Windows make sure the engine is switched to *Linux containers*, otherwise the image will not start.

> [!tip] Drop `--rm -it` when you care about durability
> With `--rm` and no volume, **every message and queue disappears** when the container stops. For anything beyond a playground, mount a volume and keep the broker's data directory:

```bash
docker run -d --name rabbit \
  -p 5672:5672 -p 15672:15672 \
  -v rabbitmq-data:/var/lib/rabbitmq \
  rabbitmq:3-management
```

## Create a panel account

> [!quote] From the source
> To get a usable panel:
> `rabbitmqctl add_user test test`
> `rabbitmqctl set_user_tags test administrator`
> `rabbitmqctl set_permissions -p / test ".*" ".*" ".*"`

```bash
rabbitmqctl add_user test test
rabbitmqctl set_user_tags test administrator
rabbitmqctl set_permissions -p / test ".*" ".*" ".*"
```

| Command | What it does |
| ------- | ------------ |
| `add_user <user> <password>` | creates the account (the default `guest`/`guest` only works from `localhost`) |
| `set_user_tags <user> administrator` | grants access to the **management UI** and the admin APIs |
| `set_permissions -p <vhost> <user> <conf> <write> <read>` | the three regexes are **configure / write / read** rights on a virtual host |

> [!info] Why three regexes?
> A vhost is a namespace of exchanges and queues. `".*" ".*" ".*"` means *"may create resources, may publish, may consume"* everywhere in `/`. In production you narrow them (e.g. only queues starting with `billing.`).

> [!danger] `test` / `test` is a sandbox credential
> Never ship it. Create a dedicated user per application, scope its permissions to a vhost, and keep the administrator tag for humans only.

> [!success] Recap
> - `-p 5672` for AMQP, `-p 15672` for the UI.
> - `add_user` → `set_user_tags administrator` → `set_permissions` on `/`.
> - `--rm` means ephemeral; add a volume when the data matters.

---

**Prev:** [[05 - How RabbitMQ Works]] · **Index:** [[00 - Index]] · **Next:** [[07 - Enable the Management Plugin]]

#rabbitmq/setup/docker
