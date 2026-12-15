## 12.1 Introduction

The C4 model provides a way to describe software architecture at different levels of abstraction. However, creating and maintaining multiple diagrams manually can become difficult, especially when the same people, software systems, containers, and relationships appear in several diagrams.

**Structurizr** is a tool for creating software architecture diagrams based on the C4 model. Instead of drawing every diagram independently, we define an architecture model once and create different views from that model.

Structurizr provides a text-based language called **Structurizr DSL (Domain-Specific Language)**. It allows us to describe architectural elements and their relationships in a structured, version-controllable format.

Official website: [https://structurizr.com/](https://structurizr.com/)
## 12.2 Why Structurizr?

Structurizr is useful because it separates the architecture model from its visual representation.

For example, a software system may contain:

- People who interact with it.
- Other software systems it communicates with.
- Containers such as web applications, APIs, and databases.
- Components inside those containers.
- Relationships between all these elements.

We define these elements and relationships in one model. Then we create different views of that model.

This provides several benefits:

1. **Consistency:** Different diagrams are generated from the same underlying model.
2. **Maintainability:** Updating an element or relationship in the model can be reflected in multiple views.
3. **Version control:** DSL files are text files and can be stored in Git.
4. **Collaboration:** Architecture changes can be reviewed through normal Git workflows.
5. **Automation:** Diagrams can be generated or exported into other formats.

Structurizr is not simply a diagram-drawing tool. Its main idea is to maintain a consistent architectural model and generate views from it.

## 12.3 Structurizr and Other Diagramming Tools

Different tools serve different purposes.

|Tool|Main purpose|
|---|---|
|Structurizr|Modeling software architecture using C4 concepts and generating multiple views|
|draw.io|General-purpose visual diagramming|
|Mermaid|Creating diagrams from text, especially in Markdown documentation|
|PlantUML|Creating UML and other diagrams from text|
|Visual Paradigm|Modeling software systems using UML and other modeling notations|

Structurizr is particularly useful when we want to maintain a consistent C4 architecture model rather than create independent diagrams.

These tools are not necessarily competitors. For example, Structurizr can be used for C4 architecture modeling, while PlantUML can be used for a detailed class diagram.

## 12.4 Understanding the Structurizr Workspace

A Structurizr workspace is the main container for an architecture model and its views.

A workspace generally contains two important sections:

### Model

The `model` section describes the architecture itself.

It contains:
- People
- Software systems
- Containers
- Components
- Relationships

### Views

The `views` section defines how the model should be presented.

It can contain:
- System Context views
- Container views
- Component views
- Dynamic views
- Deployment views
- Other supported views

The distinction is important:

**The model describes the architecture; the views describe how we want to see it.**

A simplified workspace looks like this:

```
workspace "My Architecture" "Architecture description" {

    model {
        // Define architectural elements and relationships here.
    }

    views {
        // Define architecture diagrams here.
    }
}
```

## 12.5 Getting Started with Structurizr

There are different ways to use Structurizr.

For beginners, the browser-based Playground is a convenient way to experiment with the DSL without installing anything.

## 12.6 Basic Structurizr DSL Syntax

Before modeling a real system, we need to understand the main DSL keywords.

### Workspace

Defines the workspace and its description.

```
workspace "Reservation Architecture" "C4 model of the Reservation platform." {
}
```

### Person

Represents a human user or role that interacts with a software system.

```
patient = person "Patient" "Searches for doctors and books appointments."
```

### Software System

Represents a software system.

```
reservation = softwareSystem "Reservation" "A doctor appointment booking platform."
```

An external software system can also be represented using `softwareSystem`.

```
paymentGateway = softwareSystem "Payment Gateway" "Processes online payments."
```

### Container

Represents an application or data store inside a software system.

```
backend = container "Backend API" "Provides application APIs." "ASP.NET Core Web API"
```

A database is also a container:

```
database = container "Reservation Database" "Stores application data." "SQL Server"
```

Remember: in C4, a container is not necessarily a Docker container. It is an independently runnable or deployable application or data store.

### Component

Represents a logical building block inside a container.

```
appointmentManagement = component "Appointment Management" "Manages appointment booking and cancellation." "ASP.NET Core"
```

A component is not necessarily a separately deployable application. Components normally reside inside a container.

### Relationships

Relationships describe how architectural elements interact or depend on each other.

The general syntax is:

```
source -> destination "Description" "Technology"
```

For example:

```
patient -> webApp "Uses"
webApp -> backend "Sends API requests using HTTPS and REST/JSON"
```

The description should explain the purpose of the relationship. The optional technology field can describe the protocol or technology used.

## 12.7 Modeling the Reservation Platform

Now we will apply Structurizr to a real example: **Reservation**, a doctor appointment booking platform.

The platform allows:

- Patients to search for doctors and book appointments.
    
- Doctors to manage their professional profiles and working schedules.
    
- Doctors to accept or reject appointment requests.
    
- Patients to pay for appointments.
    
- Patients to submit reviews after completed appointments.
    
- Administrators to manage users and verify doctor qualifications.
    

The platform uses:

- Next.js for the frontend.
    
- ASP.NET Core Web API for the backend.
    
- SQL Server for data storage.
    
- An external payment gateway.
    
- An external SMS provider.
    

We will use this example to create the C4 diagrams.

### Step 1 — Define the Workspace and Model

Create a file named `workspace.dsl`.

Start with the workspace and model:

```
workspace "Reservation Architecture" "C4 architecture model for a doctor appointment booking platform." {

    model {
        patient = person "Patient" "Searches for doctors, books appointments and submits reviews."
        doctor = person "Doctor" "Manages professional information, working schedule and appointment requests."
        admin = person "Admin" "Manages users and verifies doctor qualifications."

        smsProvider = softwareSystem "SMS Provider" "External service for sending OTP codes and notification messages." {
            tags "External"
        }

        paymentGateway = softwareSystem "Payment Gateway" "External service for processing online payments." {
            tags "External"
        }

        reservation = softwareSystem "Reservation" "A platform that connects patients with doctors and manages appointment booking." {

            webApp = container "Web Application" "Provides the user interface for patients, doctors and administrators." "Next.js" {
                tags "Frontend"
            }

            backend = container "Backend API" "Provides REST API endpoints and coordinates the platform's business capabilities." "ASP.NET Core Web API" {

                identityManagement = component "Identity and Access Management" "Manages user identity, OTP authentication, account registration and access control." "ASP.NET Core"

                patientManagement = component "Patient Management" "Manages patient profiles and patient-specific information." "ASP.NET Core"

                doctorManagement = component "Doctor Management" "Manages doctor profiles, qualifications, specialties and working schedules." "ASP.NET Core"

                appointmentManagement = component "Appointment Management" "Manages appointment availability, temporary reservations, booking, approval, rejection and cancellation." "ASP.NET Core"

                paymentManagement = component "Payment Management" "Coordinates payment requests and tracks transaction results." "ASP.NET Core"

                reviewManagement = component "Review Management" "Manages patient reviews and ratings after completed appointments." "ASP.NET Core"

                notificationManagement = component "Notification Management" "Coordinates OTP, booking confirmation and other notification messages." "ASP.NET Core"
            }

            database = container "Reservation Database" "Stores accounts, patient and doctor profiles, schedules, appointments, payments and reviews." "SQL Server" {
                tags "Database"
            }
        }

        patient -> webApp "Searches for doctors, books appointments and submits reviews"
        doctor -> webApp "Manages profile, working schedule and appointment requests"
        admin -> webApp "Manages users and verifies doctor qualifications"

        webApp -> backend "Sends API requests using HTTPS and REST/JSON"

        identityManagement -> database "Reads and writes account data"
        identityManagement -> notificationManagement "Requests OTP delivery"

        patientManagement -> database "Reads and writes patient data"

        doctorManagement -> database "Reads and writes doctor profiles and schedules"

        appointmentManagement -> database "Reads and writes appointment data"
        appointmentManagement -> doctorManagement "Retrieves doctor profiles and working schedules"
        appointmentManagement -> paymentManagement "Initiates payment for an appointment"
        appointmentManagement -> notificationManagement "Requests appointment notifications"

        paymentManagement -> database "Reads and writes payment records"
        paymentManagement -> paymentGateway "Processes payment transactions"

        reviewManagement -> database "Reads and writes reviews and ratings"
        reviewManagement -> appointmentManagement "Checks appointment completion and review eligibility"

        notificationManagement -> smsProvider "Sends OTP and notification messages"
    }

    views {
        systemContext reservation "SystemContext" {
            include *
            autoLayout lr
        }

        container reservation "Containers" {
            include *
            autoLayout lr
        }

        component backend "BackendComponents" {
            include *
            autoLayout lr
        }
    }
}
```

This model defines the main architectural elements and their relationships.

Notice that the components are defined inside the `Backend API` container. This is important because components belong to a container; they are not independent containers or software systems.

Also notice that the model does not contain controllers, services, and repositories as separate C4 components. Those are implementation-level technical structures, not necessarily architectural components.

### Step 2 — Create the System Context Diagram

The System Context diagram is the highest-level view of the Reservation platform.

It answers questions such as:

- Who uses Reservation?
    
- What is the purpose of the system?
    
- Which external systems does it interact with?
    

The corresponding view is:

```
systemContext reservation "SystemContext" {
    include *
    autoLayout lr
}
```

The `include *` statement includes the software system in scope and its directly connected people and external software systems. Structurizr can also create implied relationships from relationships between nested elements.
The goal is to understand the system boundary and its environment.

![[../Attachments/SystemContext-dark.png]]
### Step 3 — Create the Container Diagram

The Container diagram zooms into Reservation and shows the applications and data stores that make up the system.

In our example, we have:

|Container|Technology|Responsibility|
|---|---|---|
|Web Application|Next.js|User interface|
|Backend API|ASP.NET Core Web API|Application APIs and business capabilities|
|Reservation Database|SQL Server|Persistent application data|

The corresponding view is:

```
container reservation "Containers" {
    include *
    autoLayout lr
}
```

This diagram helps us understand the main runtime parts of the application and their relationships.
![[../Attachments/Containers-dark.png]]
### Step 4 — Create the Component Diagram

The Component diagram zooms into a particular container.

For Reservation, we choose the Backend API:

```
component backend "BackendComponents" {
    include *
    autoLayout lr
}
```

The backend contains several logical components:

|Component|Responsibility|
|---|---|
|Identity and Access Management|Registration, authentication and access control|
|Patient Management|Patient profiles|
|Doctor Management|Doctor profiles, qualifications and working schedules|
|Appointment Management|Availability, booking, approval, rejection and cancellation|
|Payment Management|Payment coordination and transaction tracking|
|Review Management|Reviews and ratings|
|Notification Management|OTP and appointment notifications|

These components are grouped by business responsibility.

For example, Appointment Management is responsible for the appointment lifecycle. It coordinates with Doctor Management to retrieve doctor schedules and with Payment Management to initiate payments.

Notification Management coordinates message delivery through an external SMS provider.

The component diagram describes architectural responsibilities and dependencies. It does not necessarily show the exact sequence of steps in a business process.
![[../Attachments/BackendComponents-dark.png]]
### Step 5 — Add Styles to the Diagrams

Structurizr supports styles that can improve the readability of diagrams.

For example:

```
styles {
    element "Person" {
        shape Person
        background #08427B
        color #FFFFFF
    }

    element "Software System" {
        background #1168BD
        color #FFFFFF
    }

    element "Container" {
        background #438DD5
        color #FFFFFF
    }

    element "Component" {
        background #85BBF0
        color #000000
    }

    element "Frontend" {
        background #2D8659
        color #FFFFFF
    }

    element "Database" {
        shape Cylinder
        background #444444
        color #FFFFFF
    }

    element "External" {
        background #999999
        color #FFFFFF
    }
}
```

The styles block should be placed inside the `views` section.

Tags allow us to apply styles to selected elements. For example, the `Database` tag can be used to display the database with a cylinder shape.

## 12.8 Level 4 — Code Diagrams

The fourth C4 level describes implementation details such as classes, interfaces, enums, and other code structures.

Structurizr DSL provides the standard C4 views for System Context, Container, and Component diagrams. It does not define a standard `code` view keyword.

For a code-level diagram, we can use a complementary tool such as PlantUML.

For example, consider the Appointment Management component.

A simplified class diagram could look like this:

```
@startuml
title Reservation - Appointment Management Code Diagram

interface IAppointmentService
interface IAppointmentRepository

class AppointmentService
class Appointment
class Doctor
class Patient
class Payment
enum AppointmentStatus

AppointmentService ..> IAppointmentRepository : uses
AppointmentService ..> Appointment : manages
AppointmentService ..> Payment : coordinates

Appointment "0..*" --> "1" Doctor : belongs to
Appointment "0..*" --> "1" Patient : booked by
Appointment --> AppointmentStatus : has status

@enduml
```

This example illustrates how the appointment-related classes might interact.

It is not a claim about the actual source code. The class names, interfaces, and relationships should be updated to match the real implementation.

Code diagrams are useful when they answer a specific question, such as:

- Which classes implement a particular responsibility?
- Which interfaces does a service depend on?
- How are important domain objects related?

They should not be created simply to reproduce the entire source code structure. Code changes frequently, so these diagrams can become outdated.
