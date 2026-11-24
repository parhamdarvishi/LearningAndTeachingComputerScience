





C4 Model 

### What is C4 model? 

- A set of hierarchical abstractions (software systems, containers, components, and code). 

- A set of hierarchical diagrams (system context, containers, components, and code). 

- <u>Notation independent.</u> 

- <u>Tooling independent.</u> 

The C4 model is an “abstraction-first” approach to diagramming software architecture, based upon abstractions that reflect how software architects and developers think about and build software. The small set of abstractions and diagram types makes the C4 model easy to learn and use. 



<!-- Start of picture text -->
software architecture<br>ee The C4 model for visualising<br>c4model.com<br>=| =|<br>so -; &<br>Be<br>=e =. =<br>=—<br>—<br>_ Zoom in<br>: Ea<br>Level 1 Level 2 Level 3 Level 4<br>Context Containers Components Code<br><!-- End of picture text -->

Use and benefit **The C4 model is:** ● an easy to learn ● developer friendly ● approach to <mark>_</mark> **software architecture diagramming** 

Good software architecture diagrams ● assist with communication inside and outside of software development/product teams ● efficient onboarding of new staff ● architecture reviews/evaluations ● <mark>_</mark> risk identification 

Abstraction A <u>software system is made up of one or more containers (applications and data stores),</u> each of which contains one or more components, which in turn are implemented by one or more code elements (classes, interfaces, objects, functions, etc). ~~<mark>pS</mark>~~ 

## Container 

Not Docker! In the C4 model, a container represents an application or a data store. A container is something that needs to be running in order for the overall software system to work. 



## Container Types 

- **Server-side web application:** A Java EE web application running on Apache Tomcat, an ASP.NET MVC application running on Microsoft IIS, a Ruby on Rails application running on WEBrick, a Node.js application, etc. 

- **Client-side web application:** A JavaScript application running in a web browser using Angular, Backbone.JS, jQuery, etc. 

- **Client-side desktop application:** A Windows desktop application written using WPF, an OS X desktop application written using Objective-C, a cross-platform desktop application written using JavaFX, etc. 

- **Mobile app:** An Apple iOS app, an Android app, a Microsoft Windows Phone app, etc. 

- Server-side console application: A standalone (e.g. “public static void main”) application, a batch process, etc. 

- **Serverless function:** A single serverless function (e.g. Amazon Lambda, Azure Function, etc). 

- **Database:** A schema or database in a relational database management system, document store, graph database, etc such as MySQL, Microsoft SQL Server, Oracle Database, MongoDB, Riak, Cassandra, Neo4j, etc. 

- ● **Blob or content store:** A blob store (e.g. Amazon S3, Microsoft Azure Blob Storage, etc) or content delivery network (e.g. Akamai, Amazon CloudFront, etc). 

- **File system:** A full local file system or a portion of a larger networked file system (e.g. SAN, NAS, etc). 

- **Shell script:** A single shell script written in Bash, etc. 

Why Container? Terms like “process”, “application”, “app”, “server”, “deployable unit”, etc all have associated implications, so the name “container” was chosen **as a generic way to describe** something in which components live. While many teams successfully use the C4 model as is, feel free to change the terminology if <mark>_</mark> needed. 

## Question? 

**Web applications; one container or two?** 

that’s two containers. 

**Is a Java JAR, C# assembly, DLL, module, etc a container?** 

Typically not. A container is a runtime construct, like an application; whereas Java JAR files, C# assemblies, DLLs, modules, etc are used to organise the code within those applications. 

**Should data storage services be shown as software systems or containers?** 

A frequently asked question is whether services like Amazon S3, Amazon RDS, Azure SQL Database, content delivery networks, etc should be shown as software systems or containers. After all, these are external services that most of us don’t own or run ourselves. 

If you’re building a software system that is using Amazon S3 for storing data, it’s true that you don’t run S3 yourself, but you do have ownership and responsibility for the buckets you are using. Similarly with Amazon RDS, you have (more or less) complete control over any database schemas that you create. For this reason, treat them as containers because they are an integral part of your software architecture, although they are hosted elsewhere. 

## Component 

The word “component” is a hugely overloaded term in the software development industry but, in the C4 model, a component is a **grouping of related functionality** encapsulated behind a well-defined interface. **If you’re using a language like Java or C#, the simplest way to think of a component is that it’s a collection of implementation classes behind an interface.** 

**Warning:** With the C4 model, components are _<u>not</u>_ <u>separately deployable units. Instead, it’s the container</u> that’s the deployable unit. In other words, all components inside a container execute in the same process space. Aspects such as how components are packaged (e.g. one component vs many components per JAR file, DLL, shared library, etc) is an orthogonal concern (نگرانی متعامد). 



- Component vs Code A component is a way to step up one level of abstraction from the code-level building blocks that you have in the programming language that you’re using. ● **Object-oriented programming languages (e.g. Java, C#, C++, etc):** A component is made up of classes and interfaces. 

- ● **Procedural programming languages (e.g. C):** A component could be made up of a number of C files in a particular directory. 

- ● **JavaScript:** A component could be a JavaScript module, which is made up of a number of objects and functions. 

- ● **Functional programming languages:** A component could be a module (a concept supported by 

- <mark>_</mark> languages such as F#, Haskell, etc), which is a logical grouping of related functions, types, etc. 

## Code 

Finally, components are made up of one or more code elements constructed with the basic building blocks of the programming language that you’re using - classes, interfaces, enums, functions, objects, etc. 



# Diagrams ● System context diagram ● Container diagram ● Component diagram ● <mark>_</mark> Code diagram 

## System Diagram 

Detail isn’t important here as this is your zoomed out view showing a big picture of the system landscape. 

The **focus should be on people (actors, roles, personas, etc) and software systems** rather than technologies, protocols and other low-level details. It’s the sort of diagram that you could show to non-technical people. 





<!-- Start of picture text -->
Personal Banking<br>Customer<br>bigbanconvia Wews acount ews account sends emalsto<br>- mmatespayments makes payments ~<br>pibednaaopsraspel RaW Single-Page Application ‘Mobile App E-mail System<br>iret aningaig ose Rea Proves olotheinerettonng TI ramet nang Rnctaniy mal Mrs<br>eee ryieasomersvatner MM teorerr er mobic ice<br>. -<br>(Makes API calls to. Makes API calls to Sends enh<br>\ - 7<br>Mainframe Banking<br>pete peso and peice) Daee<br>Information,Teleseeshashedcastigo escshisdauthentication writescoe to oo celineProvides internet banking,eat es — — ee — ‘ShoresStorescoun al l ofvocacton he ofthe  care core ‘bank banking<br>etan Ste<br>[Container] Internet Banking System<br><!-- End of picture text -->

Container Diagram 

## Note about Container Diagram 

This diagram says nothing about clustering, load balancers, replication, failover, etc because it will likely vary across different environments (e.g. production, staging, development, etc). This information is better captured via one or more deployment diagrams. 





<!-- Start of picture text -->
Matas At cals to Mebesaneatsts” ST MakaspPtcabsto Makes cals to<br>=|7 = —=<br>ses bss ses Uses<br>APlApplcaion<br>Crm Reads fom|  and Sends emai Motes Also<br>‘carer “ne “rn<br>Database E-mail system MainframeraterBanking<br>[Component] Internet Banking System - API Application<br><!-- End of picture text -->

Component Diagram 

## Note about Component Diagram 

No, only create component diagrams if you feel they add value, and consider automating their creation for long-lived documentation. 





<!-- Start of picture text -->
Fare<br>eTeR<br>Pens ey<br>a fuses 3<br>q sends my (roanGQ |<br><!-- End of picture text -->

Code Diagram 

