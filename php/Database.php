<?php
class Database {
    private string $host = 'localhost';
    private string $dbName = 'clinicdb';
    private string $username = 'root';
    private string $password = '';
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
public function registrationChecker(string $username,string $email){
    try{
$conn = $this->getConnection();    
 $sql ="Select regUsername,regEmail from account where username=:username or email=:email"; 

 $pstmt = $conn->prepare($sql);
 $pstmt->execute([
'username'=> $username,
'email'=>$email,
 ]);

 return (bool) $pstmt->fetch();
    }catch(PDOException $e){
    error_log("Error in checkingRegistrationInput". $e->getMessage());
    return false;
    }
}

public function addAccount(Account $a){
    try{
$conn = $this->getConnection();
$sql = "INSERT INTO account(regUsername, regPassword, regEmail) 
                     VALUES(:username,:password,:email)";

$pstmt = $conn->prepare($sql);

$pstmt->execute([
    'username'=> $a->getUsername(),
    'password'=> $a->getPassword(),
    'email'=> $a->getEmail(),

    ]);
    }catch(PDOException $e){
    error_log("Error in addingAccount". $e->getMessage());
    }

}

}

?>