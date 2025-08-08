create table indresh(
    id varchar(50) primary key,
    username varchar(50) unique,
    emailId varchar(50) unique not null,
    password varchar(50) not null

);