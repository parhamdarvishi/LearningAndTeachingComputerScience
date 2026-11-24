





GraphQl 

**<mark>A query language for your API</mark>** <mark>GraphQL is a</mark> **<mark>query language for APIs</mark>** <mark>and a runtime for fulflling those queries with your existing data.</mark> i <mark>GraphQL provides a complete and understandable description of the data in your API, gives clients the power to ask for exactly what they need and nothing more, makes it easier to evolve APIs over time, and enables powerful developer tools.</mark> What is GraphQL? GraphQL is the developer-friendly query language for the modern web. It transforms how apps fetch data from an API, enabling you to get exactly what you need with a single query. With a strongly typed schema at its core, GraphQL helps you define relationships between data across any number of systems, empowering you to focus on _what your data can do_ ~~<mark>—</mark>~~ instead of where it's stored. 



<!-- Start of picture text -->
GraphQL “ris<br>single HTTP endpoint multiple HTTP endpoints<br>1 network call per query 1 network call per entity<br>client-defined response content server-defined response content<br>no built-in access control access control on HTTP level<br>strictly typed / schema is required schema is optional<br>supports real-time data -<br>more complex server-side code simpler server-side code<br><!-- End of picture text -->

Rest vs GraphQl 



<!-- Start of picture text -->
API 2019-04<br>Stable Unsupported<br>API 2019-07<br>Release candidate Stable<br>API 2019-10<br>Release candidate Stable<br>202001<br>Release candidate Stable<br>API 2020-04<br>Release candidate Stable.<br>Unstable<br>lin development<br>ape 2018 sunzors ocr 2019 san 2020 apr 2020 su. 2020<br>HE orca testing] Forusein evelopment J Forusein production] notusabie<br><!-- End of picture text -->

GraphQl Versions 

# Anatomy of a GraphQL server The Schema: The GraphQL **schema** is a collection of types and feldsi that make up the comprehensive picture of everything we can do with the data in a GraphQL server. No actual data lives here; just the basic skeleton of the shapes that the live data will conform to. (Think of a blueprint!) Entry Point: A GraphQL <u>operation (the thing that the client sends to the GraphQL server) can either be a</u> **query** , a **mutation** , or a **subscription** . A query _reads_ data, a mutation _changes_ data and a subscription listens for ~~<mark>—</mark>~~ live, streaming data. 

### Schema definition language 

<mark>The GraphQL schema has its own language called</mark> **<mark>schema definition language</mark>** <mark>, or</mark> **<mark>SDL</mark>** . <mark>We'll briefly cover the syntax for SDL, but it's not the purpose of the course! In the next lesson, we'll see exactly how Hot Chocolate, the GraphQL server framework we'll be using, lets us implement GraphQL in C#, without worrying about the specifics of SDL syntax. However, it's still helpful to be familiar with SDL, since it will be the common language when discussing the schema between API and client app teams.</mark> 



<!-- Start of picture text -->
type Fruit {<br>name: String!<br>quantity: Int<br>averageWeight: Float<br>hasEdibleSeeds: E ean<br>nutrients: [Str ]<br>}<br><!-- End of picture text -->

## Data Types 



In terms of **nullability** , GraphQL denotes _non-nullable_ (or _required_ ) <u>feldsi</u> with an exclamation mark (!) after the type. In contrast, in C#, all types are non-nullable _by default_ . Nullable types are denoted with a ?. 

### **Anatomy of a GraphQL operation** 

The journey starts with a GraphQL **operation** sent from the client. We described a GraphQL <u>operation as "a</u> string that defines the selection set of fields [the client] needs". When we write this operation, we use the schema as our reference guide for what types and fields we have access to, and how they relate to each other. 



<!-- Start of picture text -->
query GetMostPopularFruit {<br>mostPopularFruit {<br>name<br>hasEdibleSeeds<br>soldBy {<br>name<br>}<br>}<br>i<br><!-- End of picture text -->

## **.NET GraphQL framework** 

● Hot Chocolate ● Graphql-dotnet -> coming soon 



Packages + Create Project In Project: 

- Create web project 

- ● Install some package for graphQl ○ HotChocolate.AspnetCore ○ HotChocolate.Data.EntityFramework ○ GraphQL.Server.Ui.Voyager 

- ● Install EF Packages 

By Cli: 



<!-- Start of picture text -->
dotnet 1 package HotChocolate.AspNetCore --version cal © Copy<br><!-- End of picture text -->



<!-- Start of picture text -->
builder.Services<br>.AddGraphQLServer();<br>var app = builder.Build();<br>app.MapGraphQL();<br>app.Run();<br><!-- End of picture text -->

Use in code 

Build GraphQl Server Type ● Annotation-based: ○ <u>resolvers. The schema is</u> In both annotation-based and code-first approaches, we only write generated automatically behind the scenes. The type systems of C# and GraphQL make this possible: C# types are mapped to GraphQL schema types, so we don't need to learn or remember the specifics of SDL syntax. ● Code-first ○ The **code-first** approach requires writing explicit code to define and wire up everything needed for a GraphQL schema, like the feldi name, field type, arguments, descriptions, and more. ● Schema-first: ○ <mark>In the</mark> **<mark>schema-frst</mark> i** <mark>approach, we write the GraphQL schema</mark> in <u><mark>SDL</mark></u> ( <u><mark>schema defnition</mark></u> i <u><mark>language). Then, we need to write resolver functions to populate each feld</mark></u> i <mark>in the schema.</mark> ~~<mark>—</mark>~~ 

Some notes Hot Chocolate comes with its own attributes we can use for GraphQL development. These attributes are like a shortcut to the code that we would need to write if using the code-first approach. You can mix and match approaches in the same project. Under the hood, both schema-first and annotation-based approaches will be translated into code-first by ~~<mark>—</mark>~~ Hot Chocolate. 



<!-- Start of picture text -->
data<br>family<br>1<br>H<br>bd . very or14319°M 49m<br>@<br><!-- End of picture text -->

Sample Get Data 



<!-- Start of picture text -->
B . ]<br>data<br>a users’<br>“family<br>GraphQl Variables HTTP Headers Y Responses @<br>5 ovey ov4929,08PM 49s<br><!-- End of picture text -->

Sample Get Data By Condition 



<!-- Start of picture text -->
BS documents Dot Sarmple Get Users x Get By Condition x SampleGet Users(With atic X +<br>oO vel Operation Schema Reference Schema Definition D A tecathostsooo<br>ro} Sample Get Users =<br>- Sample Get UsersWith lias) data<br>ee “myUsers”<br>family<br>address"<br>OEE<br>family<br>address<br>id”<br><!-- End of picture text -->

Alias 



<!-- Start of picture text -->
Get By Condition alge . =o am me Gls<br>7 Sample Get Users{With alias) “data<br>D 5<br>fanily"<br>ia<br>fanily"<br>ia<br>“ayusers2<br>family"<br>ia<br>GraphOl Variables HTTP Headers Y Responses Dv<br>5 vey 0154202229 sss<br><!-- End of picture text -->

Fragmentation 



<!-- Start of picture text -->
BS documents DB to ERD sampleGet Uses XD Get By Condition XD Sample Get Usertwitnate x [) Fragmentation Sample x (Get by variables x+O=<br>Fragmentation Sample 4 Request == |B RUN) Response b ae ed EE<br>Sample Get Users users<br>FS). Get by variables $id data”<br>‘Sample Get Users(With alias) $id eters<br>“family<br>address”<br>id”<br><!-- End of picture text -->

Variables 



<!-- Start of picture text -->
_ Get By Condition ‘$input “data”:<br>% Getby vaibles $input addUser™<br>Sample Get Users ais)<br>Graph Variables HTTP Head Responses<br>Bd<br>® 70 aaaier co2ese4a1PM 91 me<br><!-- End of picture text -->

Mutation 



<!-- Start of picture text -->
Documents D6 RD Geteyconation XD dueywithfterabdsor @ +<br>‘es Usa mutation 4 Request = (UBIRRY) response o | ce | = | ie<br>Fragmentation Sample om<br>Get By Condition data"<br>Get by variables “users'<br>‘Query wth ter abd sort name<br>Sample Get Users family 1<br>‘Sample Get Users(With alias) esid<br>|<br>family<br>address<br>GraphQ Variables HTTP Heade Y Responses @¥<br>: avery 031903387PM 37 ms<br><!-- End of picture text -->

Filter and sort 

## Concatenate 

. دارید آن را به صورت فیلدی جدید در بک اند انجام دهید concatenate در صورتی که شما 



## Accessing to specific field 

- Field-Level Authorization 

- Using Middleware for Conditional Field Access 

- Custom Resolvers Based on User Roles 

- Schema-First Approach: Field Masking: 

- .تعریف شده نیاورید shema به صورت کلی آن را در 

- 





<!-- Start of picture text -->
[UseProjection]<br>[UseFiltering]<br>[UseSorting]<br>iblic IEnumerable<GroupedUser> GetUsersGroupedByAge([Service] ApplicationDbContext _context)<br>{<br>users = _context.Set<User>().ToList();<br>return users.GroupBy(u => u.Age)<br>Select(g => GroupedUser<br>{<br>Age = g.Key,<br>Users = g.ToList()<br>2H<br>a.<br><!-- End of picture text -->

Group By Sample 

### What is Query Type? 

**1. Special Root Object** 

   - In a GraphQL schema, Query is a special type that defines **what data can be fetched** . 

   - It’s like a catalog listing all available “read” operations. 

**2. Defines Fields You Can Ask For** 

   - Each field in Query corresponds to a specific fetchable operation or resource. 

   - The fields can return scalars, objects, lists, or other complex types. 

**3. Not a Reserved Keyword, But Conventional** 

   - GraphQL doesn’t require the root query type to be named Query, but it’s the common convention. 

## Voyager 

**Introspects** your running GraphQL endpoint (using GraphQL's built-in introspection feature). 

**Visualizes** the schema as a graph where: 

● Types are nodes. 

● Relationships between types are edges. 

Lets you **click through** types, fields, and relationships to understand how everything connects. 

Is read-only — you can’t run queries there like in GraphiQL or Banana Cake Pop, but you can explore the structure. 

#### When we use Voyager? 

● Understanding **complex GraphQL schemas** (especially when you inherit an existing one). 

- Onboarding **new developers** who need to see the “big picture” of your data model. 

- Debugging type relationships. 

- Documenting your API for non-dev stakeholders. 

## How to make Better documentation 

**Use Schema Documentation Tools** 

- **Voyager** → For visualizing type relationships. 

- **GraphQL Docs** (like graphql-docs.com) → Generates static docs from introspection. 

- **Banana Cake Pop** (for HotChocolate in .NET) → Shows docstrings inline while you explore. 

- **SpectaQL** → Turns your schema into a nice HTML site. 

- **Postman** or **Insomnia** → Can also read and display GraphQL schema docs. 

### Type in GraphQl 

- Object Types 

- Scalar Types 

- Enum Types 

- Input Object Types 

- Interface Types 

- Union Types 

- Special Root Types 

   - **Query** — For fetching (read) operations. 

   - **Mutation** — For write operations. 

   - **Subscription** — For real-time updates. 

### Type in GraphQl 

Lists & Non-Null Types 

You can wrap any type to express lists and non-null constraints: 

- [User] → list of users (nullable list and nullable items). 

- [User!] → list of users (nullable list but items must not be null). 

- [User]! → non-null list (but items can be null). 

- [User!]! → non-null list of non-null items. 



Sort & Filter in graphQl 

<mark>_</mark> Mutation 

