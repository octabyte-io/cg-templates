-- OFBiz keeps its data in three databases: the main one (made by the postgres image
-- from POSTGRES_DB), plus these two for its OLAP (reporting) and tenant data.
CREATE DATABASE ofbizolap OWNER ofbiz;
CREATE DATABASE ofbiztenant OWNER ofbiz;
