---
title: Classify Machine Learning Systems (2) — Batch vs. Online
chapter: 11
section: Foundations
tags:
  - machine-learning
  - ml
  - foundations
  - batch-learning
  - online-learning
created: 2026-12-22
---

> [!abstract] Chapter 11 — Foundations
> Another classification axis: can the system learn **incrementally** from a stream of incoming data? **Batch learning** trains offline on the whole dataset; **online learning** learns instance by instance and must be guarded against bad data.

# 11 — Classify Machine Learning Systems (2): Batch vs. Online

Another criterion used to classify Machine Learning systems is whether or not the system can learn **incrementally** from a stream of incoming data.

## Batch learning

In **batch learning**, the system is incapable of learning incrementally: it must be trained using **all the available data**. This will generally take a lot of time and computing resources, so it is typically done **offline**. First the system is trained, and then it is launched into production and runs without learning anymore; it just applies what it has learned. This is called **offline learning**.

If you want a batch learning system to know about new data (such as a new type of spam), you need to train a new version of the system **from scratch** on the full dataset (not just the new data, but also the old data), then stop the old system and replace it with the new one.

Fortunately, the whole process of training, evaluating, and launching a Machine Learning system can be automated fairly easily, so even a batch learning system can adapt to change. Simply update the data and train a new version of the system from scratch as often as needed.

This solution is simple and often works fine, but training using the full set of data can take many hours, so you would typically train a new system only every 24 hours or even just weekly. If your system needs to adapt to rapidly changing data (e.g., to predict stock prices), then you need a more reactive solution.

Also, training on the full set of data requires a lot of computing resources (CPU, memory space, disk space, disk I/O, network I/O, etc.). If you have a lot of data and you automate your system to train from scratch every day, it will end up costing you a lot of money. If the amount of data is huge, it may even be impossible to use a batch learning algorithm.

Finally, if your system needs to be able to learn autonomously and it has limited resources (e.g., a smartphone application or a rover on Mars), then carrying around large amounts of training data and taking up a lot of resources to train for hours every day is a **showstopper**.

> [!tip] A better option
> Fortunately, a better option in all these cases is to use algorithms that are capable of learning incrementally.

## Online learning

In **online learning**, you train the system incrementally by feeding it data instances sequentially, either individually or by small groups called **mini-batches**. Each learning step is fast and cheap, so the system can learn about new data on the fly, as it arrives.

Online learning is great for systems that receive data as a **continuous flow** (e.g., stock prices) and need to adapt to change rapidly or autonomously. It is also a good option if you have limited computing resources: once an online learning system has learned about new data instances, it does not need them anymore, so you can discard them (unless you want to be able to roll back to a previous state and “replay” the data). This can save a huge amount of space.

Online learning algorithms can also be used to train systems on huge datasets that cannot fit in one machine’s main memory (this is called **out-of-core learning**). The algorithm loads part of the data, runs a training step on that data, and repeats the process until it has run on all of the data.

![[../Attachments/Pasted image 20261222001529.png]]

### Learning rate

One important parameter of online learning systems is how fast they should adapt to changing data: this is called the **learning rate**. If you set a **high learning rate**, then your system will rapidly adapt to new data, but it will also tend to quickly forget the old data (you don’t want a spam filter to flag only the latest kinds of spam it was shown). Conversely, if you set a **low learning rate**, the system will have more **inertia**; that is, it will learn more slowly, but it will also be less sensitive to noise in the new data or to sequences of nonrepresentative data points (**outliers**).

> [!warning] Bad data is a real risk
> A big challenge with online learning is that if **bad data** is fed to the system, the system’s performance will gradually decline. If we are talking about a live system, your clients will notice. For example, bad data could come from a malfunctioning sensor on a robot, or from someone spamming a search engine to try to rank high in search results. To reduce this risk, you need to **monitor your system closely** and promptly switch learning off (and possibly revert to a previously working state) if you detect a drop in performance. You may also want to monitor the input data and react to abnormal data (e.g., using an anomaly detection algorithm).

---

**Prev:** [[010- Reinforcement Learning]] · **Next:** [[012- Classify Machine Learning systems (3)]] · **Index:** [[00 - Index]]

#machine-learning/foundations/online-vs-batch