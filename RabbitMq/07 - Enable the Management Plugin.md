---
title: Enable the Management Plugin
chapter: 7
section: Running RabbitMQ
tags:
  - rabbitmq
  - plugins
  - management-ui
  - docker
created: 2026-11-15
---

> [!abstract] Chapter 07 — Adding plugins to Rabbit
> Three steps: create a container, **get inside it**, and enable the plugin. Without `rabbitmq_management` there is no dashboard on `15672`.

# 07 — Enable the Management Plugin

## The three steps from the source

> [!quote] From the source
> 1. Create a docker container based on the image
> 2. Go into the container — `docker exec -t -i container_name /bin/bash`
> 3. Run this command — `rabbitmq-plugins enable rabbitmq_management`

```bash
# 1. create a container (the plain image has no UI)
docker run -d --name rabbit -p 5672:5672 -p 15672:15672 rabbitmq:3

# 2. get a shell inside it
docker exec -t -i rabbit /bin/bash

# 3. enable the management plugin
rabbitmq-plugins enable rabbitmq_management
```

> [!tip] You can skip step 2
> `docker exec` accepts a command directly — no interactive shell needed:
> ```bash
> docker exec -t rabbit rabbitmq-plugins enable rabbitmq_management
> ```
> And with the `:3-management` image the plugin is **already enabled**, so steps 2–3 exist only for the plain `rabbitmq:3` image.

## Check what is enabled

```bash
# from the host
docker exec -t rabbit rabbitmq-plugins list
```

| Plugin | What it adds |
| ------ | ------------ |
| `rabbitmq_management` | the UI on `15672` **and** the HTTP management API |
| `rabbitmq_management_agent` | the metrics collector the UI reads from (pulled in automatically) |
| `rabbitmq_shovel` | move messages from one broker to another |
| `rabbitmq_federation` | link brokers across data centres |
| `rabbitmq_delayed_message_exchange` | a `x-delayed-message` exchange type |
| `rabbitmq_prometheus` | a `/metrics` endpoint for monitoring |

> [!info] Plugin state is stored in the container
> Enabling a plugin writes to the node's **enabled_plugins** file inside the container. If the container is recreated (no volume), the plugin is gone — use the `-management` image or a startup command so the state is reproducible.

## Open the UI

```text
http://localhost:15672

   login with the user you created in note 06
   (add_user → set_user_tags administrator → set_permissions)
```

| UI tab | What you look at |
| ------ | ---------------- |
| **Overview** | message rates, connections, channels, node health |
| **Connections / Channels** | who is connected, and how many channels each connection opened |
| **Exchanges** | the exchange list with type, durability, bindings |
| **Queues** | depth, consumers, unacked, ready — the backlog you must watch |
| **Admin** | users, vhosts, permissions, policies, feature flags |

> [!warning] Do not expose `15672` to the internet
> The management UI is an **admin surface** with full control over queues and permissions. Publish it only on an internal network, or keep it behind a VPN / reverse proxy with TLS.

> [!success] Recap
> `docker exec … rabbitmq-plugins enable rabbitmq_management` is the manual route; `rabbitmq:3-management` is the pre-baked one. Either way you then need an **administrator-tagged user** ([[06 - Install RabbitMQ with Docker]]).

---

**Prev:** [[06 - Install RabbitMQ with Docker]] · **Index:** [[00 - Index]] · **Next:** [[08 - Sending Messages - Queues and Exchanges]]

#rabbitmq/setup/management-plugin
