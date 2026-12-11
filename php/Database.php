<?php
class Database {
    private string $host = 'localhost';
    private string $dbName = 'clinicdb';
    private string $username = 'webclinic';
    private string $password = 'dev_admin';
    private ?PDO $conn = null;

    public function getConnection(): PDO {
        if ($this->conn === null) {
            $dsn = "mysql:host={$this->host};dbname={$this->dbName};charset=utf8mb4";
            
            $this->conn = new PDO($dsn, $this->username, $this->password, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                // Return rows as associative arrays ['column' => 'value']
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);
        }

        return $this->conn;
    }


public function registrationChecker(Account $a){
 $conn =$this->getConnection(); 
 $sql ="Select username,email from useraccount where username=:username or email=:email"; 


}


}

?>