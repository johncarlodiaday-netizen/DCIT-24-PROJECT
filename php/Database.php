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

public function addAccount(Account $a,Contact $c,PatientInfo $p){
try{

$conn = $this->getConnection();
$sqlAccount = "INSERT INTO account(regUsername, regPassword, regEmail) 
                     VALUES(:username,:password,:email)";

$sqlContact ="INSERT INTO contact(accountId, email, mobile, street, barangay, city, province, zip)
                           VALUES(:accountId,:email,:mobile,:street,:barangay,:city,:province,:zip)";
$sqlPatientInfo = "INSERT INTO patientinfo( accountId, firstName, middleName, lastName, suffix, birthDate, sex, civilStatus, nationality, idType, idNumber, emergencyName, emergencyRelation, emergencyMobile)
                            VALUES( :accountId, :firstName, :middleName, :lastName, :suffix, :birthDate, :sex, :civilStatus, :nationality, :idType, :idNumber,:emergencyName,:emergencyRelation,:emergencyMobile)";


$pstmtAccount = $conn->prepare($sqlAccount);
$pstmtContact = $conn->prepare($sqlContact);
$pstmtPatientInfo = $conn->prepare($sqlPatientInfo);

$pstmtAccount->execute([
    'username'=> $a->getUsername(),
    'password'=> $a->getPassword(),
    'email'=> $a->getEmail(),

    ]);

$accountId = (int) $conn->lastInsertId();
$pstmtContact->execute([
                'accountId'=>$accountId, 
                'email    '=>$c->email,
                'mobile   '=>$c->mobile,
                'street   '=>$c->street,
                'barangay '=>$c->barangay,
                'city     '=>$c->city,
                'province '=>$c->province, 
                'zip      '=>$c->zip,    
    $c->

    ]);
$pstmtPatientInfo->execute([
    'accountId    '    => $accountId, 
    'firstName    '    => $p->firstName ,
    'middleName   '    => $p->middleName ,
    'lastName     '    => $p->lastName,
    'suffix       '    => $p->suffix,
    'birthDate    '    => $p->birthDate,
    'sex          '    => $p->sex ,
    'civilStatus  '    => $p->civilStatus ,
    'nationality  '    => $p->nationality ,
    'idType       '    => $p->idType,
    'idNumber     '    => $p->idNumber,
    'emergencyName'    => $p->emergencyName,
    'emergencyRelation'=> $p->emergencyRelation,
    'emergencyMobile'  => $p->emergencyMobile

    ]);
    }catch(PDOException $e){
    error_log("Error in addingAccount". $e->getMessage());
    }

}
public function getAccountId(string $username){
try{
$conn = $this->getConnection();
$sql='SELECT accountId from account where regUsername = :username';

$pstmt = $conn->prepare($sql);
$pstmt->execute([
    'username'=>$username
]);
$id = $pstmt->fetchColumn();
return $id !==false?(int) $id:null;
}catch(PDOException $e){
    error_log('Error in getting accountId' . $e->getMessage());
    return null;
    }

}
}

?>