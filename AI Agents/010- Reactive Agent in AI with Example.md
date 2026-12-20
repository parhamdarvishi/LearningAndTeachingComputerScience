---
title: Reactive Agent in AI with Example
chapter: 10
section: Agent Types
tags:
  - ai-agents
  - agents
  - reactive-agents
  - architecture
  - example
created: 2026-12-20
---

> [!abstract] Chapter 10 — Agent Types
> The **Reactive Agent**: the simplest kind of agent — it reacts to its surroundings with basic **if-then rules**, with no internal model and no planning. Architecture, a worked obstacle-avoidance example, plus advantages and limitations.

# 10 — Reactive Agent in AI with Example

Agents are essential in the field of artificial intelligence (AI) because they solve complicated issues, automate processes, and mimic human behavior. A fundamental concept in this discipline is the idea of an agent. An agent is a software entity capable of sensing its environment, deciding what actions to take, and executing those decisions.

When changes occur in its surroundings, a reactive AI agent reacts immediately to them without the need of internal models or convoluted decision-making procedures. These agents respond to their surroundings by eliciting basic rules or behaviors. Reactive agents are sentient entities that respond to their environment instinctively, much like insects do to different stimuli.

## Key terminology

To help us comprehend better, here’s a summary of some important terminology:

| Term | Meaning |
| ---- | ------- |
| **Agent** | An agent is a software entity with the ability to sense its surroundings, decide what to do, and act. |
| **Environment** | The physical location where the agent functions. It might be virtual (like a gaming world) or tangible (like a robot’s workstation). |
| **Perception** | Perception is the process of using sensors to collect data about the surroundings (e.g., a temperature sensor in a thermostat). |
| **Action** | What the agent does to change its surroundings or accomplish its objectives. |

## Architecture components of Reactive Agents

After grasping the fundamental idea, let’s examine the internal workings of a reactive agent and explore its various architectural parts. The architecture of a reactive agent is composed of three primary modules:

1. **Perception Module**
2. **Action Selection Module**
3. **Execution Module**

### Perception Module

> [!info] Function
> The **Perception Module** acts as the agent’s eyes and ears, gathering sensory data from the environment.

**Components:**

- **Sensors** — devices or software mechanisms that detect and measure various environmental parameters.
- **Data Processing** — initial processing and filtering of sensory inputs to make the data usable for decision-making.

**Role:** This module collects and processes data from the environment, providing the necessary information for the agent to understand its current state.

### Action Selection Module

> [!info] Function
> The **Action Selection Module** is the brain of the operation. It processes the perceived information against a set of predefined rules or a behavior table to decide the most appropriate action.

**Components:**

- **Rule-Based System** — a collection of if-then rules that map specific sensory inputs to actions.
- **Behavior Table** — a predefined table that lists possible actions based on different sensory inputs.

**Role:** This module processes the data from the Perception Module, matches it against predefined rules, and selects the best action to perform.

### Execution Module

> [!info] Function
> The **Execution Module** translates the selected action into the real world.

**Components:**

- **Actuators** — mechanisms that physically carry out actions, such as motors or servos in robots.
- **Command Interface** — software or hardware interfaces that execute commands, such as API calls or system functions.

**Role:** This module implements the decisions made by the Action Selection Module, interacting with the environment to achieve the agent’s goals.

```text
   Environment
       │  (sensory data)
       ▼
  ┌──────────────────┐        ┌────────────────────────┐        ┌──────────────────┐
  │ Perception Module│ ─────► │ Action Selection Module│ ─────► │ Execution Module │
  │  Sensors → Filter│        │  Rule-Based System     │        │   Actuators      │
  └──────────────────┘        │  Behavior Table        │        └──────────────────┘
        ▲                     └────────────────────────┘                │
        │                                                               │
        └───────────── feedback from the environment ◄─────────────────┘
```

## Reactive agent for autonomous obstacle avoidance

Consider a reactive robot designed for obstacle avoidance:

| Module | Behaviour |
| ------ | --------- |
| **Perception Module** | The robot uses ultrasonic sensors to detect obstacles in its path. These sensors collect distance data and send it to the data processing unit to filter out noise and irrelevant information. |
| **Action Selection Module** | The robot has a rule-based system where, if an obstacle is detected within a certain range, the rule might be to turn left. The data from the Perception Module is matched against these rules to determine the appropriate action. |
| **Execution Module** | Once the Action Selection Module decides to turn left, the Execution Module sends signals to the robot’s motors to initiate the turn, avoiding the obstacle. |

In this scenario, the Perception Module continuously scans for obstacles, the Action Selection Module processes this sensory data to decide on a turn, and the Execution Module executes the turn to avoid the obstacle. This simple yet effective architecture enables the robot to navigate and avoid collisions autonomously.

## Implementation of a reactive agent for autonomous obstacle avoidance

In this example, we’ll create a simple reactive agent for a robot that avoids obstacles. The robot will move forward until it detects an obstacle, at which point it will change direction.

```python
# A minimal reactive agent: rule-based, stateless, no internal model
RULES = {
    "obstacle": "turn",
    "clear":    "move_forward",
}

def reactive_agent(percept: str) -> str:
    """Map the current percept straight to an action via a behavior table."""
    return RULES.get(percept, "move_forward")

# Sense → decide → act, one step at a time (no memory of past steps)
for percept in ("clear", "clear", "obstacle"):
    action = reactive_agent(percept)
    print(f"percept={percept:<9} action={action}")
```

```text
  percept    action
  ───────    ─────────────
  clear      move_forward
  clear      move_forward
  obstacle   turn
```

## Advantages of Reactive Agents

- **Simplicity** — reactive agents are easy to design and implement due to their straightforward architecture and rule-based decision-making process.
- **Speed** — they offer quick responses to environmental changes, making them suitable for tasks that require fast reactions.
- **Scalability** — reactive agents can be easily scaled to handle various tasks, as they rely on modular components that can be adapted and extended.
- **Low Resource Requirements** — they have minimal computational resource requirements, making them suitable for systems with limited processing power.

## Limitations of Reactive Agents

- **Lack of Memory** — reactive agents cannot remember past experiences or learn from previous interactions, limiting their ability to improve over time.
- **Limited Decision-Making** — decisions are based solely on current perceptions, which may lead to suboptimal actions in complex scenarios.
- **Predictability** — the behavior of reactive agents can be predictable and may not handle unexpected scenarios well, as they follow predefined rules without adaptation.
- **No Learning Capability** — they lack the ability to learn or adapt from past interactions, which limits their ability to perform tasks that require learning or adaptation.
- **Suboptimal Performance** — in complex situations, reactive agents may not perform optimally due to their reliance on simple rule-based actions, leading to suboptimal outcomes.

> [!warning] The trade-off
> Speed is bought with memory. A reactive agent is fast and cheap, but it can only react to the **present** — it cannot plan, and it cannot learn.

## Example of a Reactive Agent: smart vacuum cleaner

A **Reactive Agent** is an intelligent agent that makes decisions based on its current perception of the environment, without considering past experiences or planning for the future.

For example, a smart vacuum cleaner follows these rules:

- **If** the floor is dirty → clean the floor.
- **If** there is an obstacle → change direction.
- **If** the floor is clean → move forward.

```python
def reactive_agent(percept):
    if percept == "dirty":
        return "Clean"
    elif percept == "obstacle":
        return "Turn"
    else:
        return "Move forward"
```

### Other examples of Reactive Agents

- **Thermostat** — turns on the heater when the temperature is low.
- **Automatic door** — opens when a person approaches.
- **Traffic light** — adjusts signals based on current traffic conditions.
- **Game NPC** — reacts when it detects a player.

---

**Prev:** [[009- How to select AI agent framework]] · **Index:** [[00 - Index]]

#ai-agents/agent-types/reactive