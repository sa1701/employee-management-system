// This Node.js file is used to create the project database table.
// @author Dr. Haitham Yaish
// @date 11 June 2023

var mysql = require('mysql');

var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "seif_2006",   // provide your own password.
    database: "csit128_example" 
});

con.connect(function (err) {
    if (err) throw err;
    console.log("Connected!");
    // Create employee table.
    var sql_table = "CREATE TABLE employee (emp_id INT PRIMARY KEY, " + 
    "emp_f_name VARCHAR(50)," +
    "emp_l_name VARCHAR(50)," +
    "emp_email  VARCHAR(255)," +
    "emp_salary DECIMAL(11,2)," +
    "emp_birthdate DATE," +
    "emp_joining_date DATE," +
    "emp_job_type VARCHAR(50)," +
    "emp_gender char," +
    "emp_username VARCHAR(50)," +
    "emp_password VARCHAR(50))" ;
    con.query(sql_table, function (err, result) {
        if (err) throw err;
        console.log("Employee Table created");
    });
});