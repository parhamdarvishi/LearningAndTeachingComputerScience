





ADO.net 

## What is ADO.net? 

ADO.NET (short for ActiveX Data Objects for .NET) is a set of data access components and libraries provided by Microsoft as part of the .NET Framework. It is used for connecting to and manipulating data from various data sources, such as databases, XML files, and web services, in applications developed using the .NET platform, including C#, VB.NET, and other .NET languages. 



ADO.NET provides a way to interact with data in a disconnected and connected manner 

##### **1. Connected Data Access:** 

- **Connection** : ADO.NET provides classes for establishing connections to various data sources, such as SQL Server, Oracle, MySQL, etc. The primary class for this purpose is SqlConnection for SQL Server databases. 

- **Command** : You can create and execute SQL commands (queries, inserts, updates, and deletes) using classes like SqlCommand, OleDbCommand, and OracleCommand. 

- **DataReader** : A DataReader allows you to retrieve data from a data source in a read-only and forward-only manner, which is particularly useful for querying large datasets. 

##### **2.Disconnected Data Access:** 

- **DataSet** : ADO.NET's DataSet is an in-memory representation of data retrieved from a data source. It can hold multiple DataTables, which are structured like database tables, along with relationships and constraints. 

- **DataAdapter** : DataAdapters are used to populate a DataSet with data from a data source and to update changes made in the DataSet back to the data source. The SqlDataAdapter is commonly used with SQL Server databases. 



<!-- Start of picture text -->
Normal Forms<br>eg SE Ge a<br>INF 2NF | 3NF BCNF aw |f SNF<br><!-- End of picture text -->

Normal Form(NF) 

Form(1NF) Form(2NF) Form(3NF) First Normal ANF - Normal 2NF re Normal * Single atomic © Satisfy all NF * Satisfy all value in each conditions conditions of 2NF column * Partial «Transitive * Each row have dependencies dependency of unique identifier must be removed non-key from the table attributes on key column must be removed 

# **Database Application** Table class ستون Property/Field سطر List<class> کلید یکتا/کلید اصلی Id ~~<u><mark>—_—</mark></u>~~ 

#### CSharp Data Types mapping SQl Server Data Type 

<u>htps://learn.microsoft .com/ent</u> -us/dotnet/framework/data/adonet/sql-server-data-type-mappings 



<mark>_</mark> Create Database 

## Create Table 

```
CREATETABLEtable_name (
```

```
);
```

```
column1 datatype,
```

```
column2 datatype,
```

```
column3 datatype,
```



<mark>_</mark> Create Table 

### SQL Insert into 

```
INSERTINTOtable_name (column1, column2, column3, ...)
```

```
VALUES (value1, value2, value3, ...);
```



### Update record 

```
UPDATEtable_name
```

```
SETcolumn1 = value1, column2 = value2, ...
```

```
WHEREcondition;
```



Delete `DELETE FROM` _`table_name`_ `WHERE` _`condition`_ <mark>_</mark> `;` 

| SQL Query Execution Order 



<!-- Start of picture text -->
B ByteByteGo.com<br><!-- End of picture text -->



<!-- Start of picture text -->
2 tl<br>OX SELECT column_a, column_b<br>. >FROM t1<br>JOIN t2<br>pe | ON t1.column_a = t2.column_a<br>Eeaea / WHERE. constraint_expression<br>li ———F-— GROUP BY column<br>sore<br>EEE _—_ HAVING constraint_expression. ;<br>ai / ORDER BY column ASC/DESC<br>Py A<br>Saao LIMIT count;<br>;<br>aes ~<br>a=<br>— ~<br>aaa<br>oooI]<br><!-- End of picture text -->



<!-- Start of picture text -->
by levelupcoding.co<br>6<br>SELECT<br>5 DISTINCT character.class, ay oNiet.s<br>AVG(stats.experience_points) AS average_experience "PN<br>FROM character 2<br>JOIN stats ON character.character_id = stats.character_id<br>2 WHERE stats. level >= 10<br>GROUP BY character.class 3<br>4 HAVING AVG(stats.experience_points) > 2000<br>ORDER BY average_experience DESC 7<br>8 LIMIT 10 OFFSET 5;<br>a ee] > ae]<br>eonout )<br>uml (eel<—(ae)<br>coe<br>toyu<br>LEVEL UP<br>CODING CV oNikkiSiapno §=— EW @ChrisStaud<br><!-- End of picture text -->



<!-- Start of picture text -->
SQL Injection_s a<br>ine<br>by levelupcoding.co<br>Username: aoo<br><!-- End of picture text -->

username='UseR 5 

rot 0 LEVEL UP CODING 

BY eNikkiSiapno §=— (J W @ChrisStaud 

