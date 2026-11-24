





Docker(as developer) 

What is Docker? Docker is an open platform for **developing, shipping, and running** applications. Docker enables you to separate your applications from your infrastructure so you can deliver software quickly. . به وجود آمده استcgroup , namespace داکر به صورت کلی روی دو قابلیت . به ما در بحث منابع کمک میکنهcgroup بخش هم به ما تو مدیریت ها کمک میکنهNamespace بحث https://www.linkedin.com/pulse/understanding-docker-container-lifecycle-depth-rohit- <mark>_</mark> kumar-shaw/ 



**Build Once, Run Anywhere** 

# What is Container? 

An on-demand unit that may be developed to deploy a specific application or environment is called a “Docker Container.” To fully satisfy the criteria from an operating system perspective, it might be an Ubuntu container, CentOs container, etc. 

In other words, I want to find a way to guarantee that, once my application is built, 

anyone can use it, regardless of the OS they are using, the version of the dependency they have, or even if they have it or not. 

#### Brief History of Container Technology 



<!-- Start of picture text -->
FreeBSD Jails Solaris Zones RedHat adds user Docker provides:<br>expand on bring the namespaces, simple user tools<br>Unix chroot to 2001 concapt of 2006 limiting root access 2008 and images.<br>isolate files: snapshots in containers: ‘Containers go<br>So. oS. ~~<br>bid, a<br>} ——*—_7 —<br>2 rarjs Google M@redna F=R= lp<br>A solaris g Bredhat. 2. = 55. z<br>S- =<br>2000 Linux-W Server 2004 Google introduces 2008 IBM creates LMC 2013<br>ports kernal Procass. providing user tools:<br>isolation, but ‘Containers, marged for egroups and<br>raquiresae as ogroups namespaces &<br><!-- End of picture text -->



<!-- Start of picture text -->
&<br><!-- End of picture text -->



<!-- Start of picture text -->
Scale Up — yp—r—“(<‘é‘CN<br>= = = ooo<br><!-- End of picture text -->

Scale Out @+@+2+2 



<!-- Start of picture text -->
Simplifying Code Pipeline<br>Configuration Management<br>aA Developer Productivity App Isolation<br>8 Docker<br>Use Cases<br>rane] = u<br>Gimp Server Consolidation Debugging Capabilities rT 3<br>=i) Multi-tenancy; DeploymentRapid >><br><!-- End of picture text -->



<!-- Start of picture text -->
App 1 App2<br>VM Appi<br>Bins/Libs Bins/Libs App2 Container<br>Hypervisor yntainer Engine<br>Host OS Host OS<br>Hardware Hardware<br>Virtual Machine Containers<br>Virtual Machine vs Containers<br><!-- End of picture text -->



<!-- Start of picture text -->
manages manages<br>Client<br>docker CLI<br>| en | le<br>Server<br>manages docker daemon manages<br>a<br>eoShe ee te<br><!-- End of picture text -->

Docker Components 

|C:\Users\Asus>docker<br>|version|
|---|---|
|Client:||
|Cloud integration:|v1.0.35+desktop.13|
|Version:<br><br>|Zope<br>|
|API<br>version:|1.45|
|Go version:|go1.21.9|
|Git<br>commit:|Ucf5afa|
|Built:|Tue Apr 30 11:48:43 2024|
|0S/Arch:<br>|windows/amd64<br>|
|Context:|default|
|Server:<br>Docker Deskt<br>|op 4.30.0<br>(149282)|
|Engine:||
|Version:<br>|26.1.1<br><br><br>|
|API version:|1.45<br>(minimum version<br>1.24)|
|Go version:<br>|go1.21.9<br>|
|Git commit:|ac2de55|
|Built:<br>|Tue Apr 30 11:48:28 2024<br>|
|0S/Arch:<br>|Linux/amd64<br>|
|Experimental:<br>|false|
|containerd:<br>||
|Version:<br>|1.6.31<br>|
|GitCommit:|€377cd56a71523140ca6ae87e30244719194a521|
|runc:||
|Version:<br>|i111)<br>|
|GitCommit:<br>docker-init:<br>Version:|v1.1.12-0-g51d5e94<br>0.19.0|





Create Image or container by REST Docker 



<!-- Start of picture text -->
Dockerfile Docker Image<br>Bm,<br>Build Run *<br>=> a “> F<br><!-- End of picture text -->

What is DockerFile? ● Using a unique syntax, a text configuration file known as a Dockerfile is created. ● It provides step-by-step instructions for all the tasks you must execute in order to put together a Docker Image. ● This file is processed by the docker build command, creating a Docker Image that may be started using the docker run command or pushed to an ongoing image repository. <mark>_</mark> 



<!-- Start of picture text -->
mer .microsoft.com/dotnet/sdk:8.0 AS build<br>/source<br>dotnet publish-o /app<br>mcr.microsoft.com/dotnet/aspnet:8.<br>/app<br>--from=build /app .<br>&<br>$APP_UID<br>["./aspnetapp"]<br><!-- End of picture text -->

<u>htps://ray.so/X01w8Ftt</u> 

## DockerFile syntax 

|Add|Add local or remote files and directories.|
|---|---|
|ARG|Use build-time variables.|
|CMD|Specify default commands.|
|COPY|Copy files and directories.|
|ENTRYPOINT|Specify default executable.|
|ENV|Set environment variables.|
|EXPOSE|Describe which ports your application<br>is listening on.|
|FROM|Create a new build stage from a base<br>image.|
|HEALTHCH<br>ECK|Check a container's health on startup.|
|LABEL|Add metadata to an image.|



|MAINTAINER|Specify the author of an image.|
|---|---|
|ONBUILD|Specify instructions for when the<br>image is used in a build.|
|BUILD|Execute build commands.|
|SHEL|Set the default shell of an image.|
|STOPSIGNAL|Specify the system call signal for<br>exiting a container.|
|ENV|Set environment variables.|
|USER|Set user and group ID.|
|VOLUME|Create volume mounts.|
|WORKDIR|Change working directory.|





<!-- Start of picture text -->
docker push<br>docker tag S| docker pull<br>. docker run decker build .<br>conrainert Image Dockerfile<br>Docker Engine. COPYFROM<br>RUN<br>decker ps dacke Images CHO<br>Operating List of List of<br>System containers images<br><!-- End of picture text -->

# How to dockerize app in .NET 

- Create .NET Project 

- ● Run Docker Desktop ● Run command wherever dockerfile exists. 

   - docker build -t my-image-name:tag . 

- For Docker Compose: 

   - docker-compose up --build 

# Docker Compose 

**Docker Compose** is a **tool** used for **defining and running multi-container Docker applications** . 

Docker Compose allows you to: 

- Define all your app’s services (like **databases** , **APIs** , **frontends** , etc.) in a single **YAML file** (dockercompose.yml) 

- Start, stop, and manage these services with a **single command** 

- Ensure services can **communicate** with each other via a **shared network** 

- **Build** , **configure** , and **scale** services quickly during development or testing 

## Docker Compose 

**1. docker-compose.yml File** 

A YAML file that describes: 

- **Services** : Containers to run (e.g., api, db) 

- **Volumes** : Persistent data storage 

- **Networks** : Communication between services 

- **Environment variables** , ports, dependencies, etc. 

### **When Should You Use Docker Compose?** 

- During **local development** of multi-service apps 

- When writing **integration tests** for apps using real services 

- For **demo environments** or staging setups. 



# Devpod & Devcontainer 

DevPod is a tool used to create reproducible developer environments. Each <u>de</u> developer environment runs in a separate container and is specified through a <u>vcontainer.json. DevPod providers can create these containers on the local</u> computer, any reachable remote machine, or in a public or private cloud. It's also possible to extend DevPod and write your own custom providers. 







Docker terminology 

# Image 

A package with all the dependencies and information needed to create a container. 

An image includes: 

- All the dependencies (such as frameworks) 

- ● Deployment configuration 

- ● Execution configuration 

Usually, an image derives from multiple base images that are layers stacked on top of each other to form the container filesystem. An image is immutable once it has been created. 

Container: An instance of a Docker image. A container represents the execution of a single application, process, or service. It consists of the contents of a Docker image, an execution environment, and a standard set of instructions. When scaling a service, you create multiple instances of a container from the same image. Or a batch job can create multiple containers from the same image, passing different parameters to each instance. 

https://learn.microsoft.com/en-us/dotnet/core/docker/build-container?tabs=windows&pivots=dotnet-8-0 



Volumes: Offer a writable filesystem that the container can use. Since images are read-only but most programs need to write to the filesystem, volumes add a writable layer, on top of the container image, so the programs have access to a writable filesystem. 



Tag: A mark or label you can apply to images so that different images or versions of the same image (depending on the version number or the target environment) can be identified 



Multi-stage Build: Is a feature, since Docker 17.05 or higher, that helps to reduce the size of the final images. For example, a large base image, containing the SDK can be used for compiling and publishing and then a small runtime-only base image can be used to host the application. 



Repository (repo): A collection of related Docker images, labeled with a tag that indicates the image version. Some repos contain multiple variants of a specific image, such as an image containing SDKs (heavier), an image containing only runtimes (lighter), etc. Those variants can be marked with tags. A single repo can contain platform variants, such as a Linux image and a Windows image. 



Registry: A service that provides access to repositories. The default registry for most public images is Docker Hub (owned by Docker as an organization). A registry usually contains repositories from multiple teams. Companies often have private registries to store and manage images they’ve created. Azure Container Registry is another example. 



Multi-arch image: For multi-architecture (or multi-platform), it’s a Docker feature that simplifies the selection of the appropriate image, according to the platform where Docker is running. For example, when a Dockerfile requests a base image FROM mcr.microsoft.com/dotnet/sdk:7.0 from the registry, it actually gets 7.0nanoserver-ltsc2022, 7.0-nanoserver-1809 or 7.0-bullseye-slim, depending on the operating system and version where Docker is running. 



Docker Hub: A public registry to upload images and work with them. Docker Hub provides Docker image hosting, public or private registries, build triggers and web hooks, and integration with GitHub and Bitbucket. 



Compose: A command-line tool and YAML file format with metadata for defining and running multicontainer applications. You define a single application based on multiple images with one or more .yml files that can override values depending on the environment. After you’ve created the definitions, 



Cluster: A collection of Docker hosts exposed as if it were a single virtual Docker host, so that the application can scale to multiple instances of the services spread across multiple hosts within the cluster. Docker clusters can be created with Kubernetes, Azure Service Fabric, Docker Swarm and Mesosphere DC/OS. 



Orchestrator: A tool that simplifies the management of clusters and Docker hosts. Orchestrators 

enable you to manage their images, containers, and hosts through a command-line interface (CLI) or a graphical UI. You can manage container networking, configurations, load balancing, service discovery, high availability, Docker host configuration, and more. An orchestrator is responsible for running, distributing, scaling, and healing workloads across a collection of nodes. Typically, orchestrator 

products are the same products that provide cluster infrastructure, like Kubernetes and Azure Service Fabric, among other offerings in the market. 



<!-- Start of picture text -->
Basic taxonomy in Docker vost Docker<br>= Registry .<br>PCE cr On-premises<br>Registry a Docker Trusted (‘n’ private organizations)<br><= B Registry on-prem.<br>aa= A Registry DockerRegistry Hub<br>3 Stores many<br>=— Ya : static images DockerRegistry Trusted on-cloud<br>= | I mages Azure Container-<br>Static, persisted container image Registry<br>Z AWSRegistry Container (specificPublic Cloud vendors)<br>| App Google<br>g @ Container<br>Ee Container Registry<br>><br>ccc, ‘an anImage-instanceapp process (service/web)running Quay<br>Sf y Registry<br>Other Cloud<br><!-- End of picture text -->

<mark>_</mark> Dotnet history 



Containerizing monolithic applications 

- Manage state and data in Docker applications In most cases, you can think of a container as an instance of a process. The following solutions are used to manage data in Docker applications: From the Docker host, as Docker Volumes: •       Volumes are stored in an area of the host filesystem that’s managed by Docker. •       Bind mounts can map to any folder in the host filesystem, so access can’t be controlled from Docker process and can pose a security risk as a container could access sensitive OS folders. •       tmpfs mounts are like virtual folders that only exist in the host’s memory and are never written to the filesystem. From remote storage: •       Azure Storage, which provides geo-distributable storage, providing a good long-term persistence solution for containers. •       Remote relational databases like Azure SQL Database or NoSQL databases like Azure Cosmos 

- <mark>_</mark> DB, or cache services like Redis. 







Docker on linux 

- After login to server: 

   - Pwd (Print Working Directory) 

   - df -h (Disk Free) 

   - Whoami (Who am i) 

- docker --version 

   - Install by docker.io 

   - Install by Docker Engine 

- Before install: 

   - sudo apt update 

   - sudo apt install ca-certificates curl 

   - sudo install -m 0755 -d /etc/apt/keyrings 

   - Check network connection (can this box reach Docker Hub?)

      ```bash
      curl -I --connect-timeout 10 \
      "https://auth.docker.io/token?service=registry.docker.io"
      ```

      - Expected: `HTTP/2 401` (Unauthorized) — good news, the request reached Docker Hub; the `401` only means "no token in the request".
      - `curl: (28) Connection timed out` / empty reply → DNS, proxy or firewall is blocking `auth.docker.io` / `registry.docker.io`.


   - sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc 

   - sudo chmod a+r /etc/apt/keyrings/docker.asc 

- After install 

sudo tee /etc/apt/sources.list.d/docker.sources <<EOF Types: deb URIs: https://download.docker.com/linux/ubuntu Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}") Components: stable Architectures: $(dpkg --print-architecture) Signed-By: /etc/apt/keyrings/docker.asc EOF 

After download: 

- sudo apt update 

- sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-composeplugin 

After install: 

- sudo systemctl status docker 

- ● sudo docker --version 

- sudo docker run hello-world 



<mark>_</mark> 

