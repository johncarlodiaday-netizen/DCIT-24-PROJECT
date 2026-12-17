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
 $sql ="Select regUsername,regEmail from account where regUsername=:username or regEmail=:email"; 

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
public function loginChecker(object $data){
try{
$conn = $this->getConnection();
$sql = "SELECT accountId,regUsername, regPassword from account where regUsername=:username";
$pstmt = $conn->prepare($sql);
$pstmt->execute([
'username'=> $data->username,
]);
$user= $pstmt->fetch();

if ($user && password_verify($data->password, $user['regPassword'])) {
     if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }
            $_SESSION['accountId'] = $user['accountId'];
            $_SESSION['regUsername'] = $user['regUsername'];

            return new Response("Login verified", "Success", true);
             // Or return $user / a Response object
        }
        return new Response("Login failed to verify", "Failed", false);
}catch(PDOException $e){
error_log("Error in Login". $e->getMessage());
return new Response("Database error", "Failed", false);
}
}
public function addAccount(Account $a,Contact $c,PatientInfo $p):Response{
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
    'password'=> password_hash($a->getPassword(), PASSWORD_DEFAULT),
    'email'=> $a->getEmail(),

    ]);

$accountId = (int) $conn->lastInsertId();
$pstmtContact->execute([
                'accountId'=>$accountId, 
                'email'    =>$c->email,
                'mobile'   =>$c->mobile,
                'street'   =>$c->street,
                'barangay' =>$c->barangay,
                'city'     =>$c->city,
                'province' =>$c->province, 
                'zip'      =>$c->zip,    
    

    ]);
$pstmtPatientInfo->execute([
    'accountId'        => $accountId, 
    'firstName'        => $p->firstName ,
    'middleName'       => $p->middleName ,
    'lastName'         => $p->lastName,
    'suffix'           => $p->suffix,
    'birthDate'        => $p->birthDate,
    'sex'              => $p->sex ,
    'civilStatus'      => $p->civilStatus ,
    'nationality'      => $p->nationality ,
    'idType'           => $p->idType,
    'idNumber'         => $p->idNumber,
    'emergencyName'    => $p->emergencyName,
    'emergencyRelation'=> $p->emergencyRelation,
    'emergencyMobile'  => $p->emergencyMobile

    ]);
    return new Response("Registration complete", "Success",true);
    }catch(PDOException $e){
    error_log("Error in addingAccount". $e->getMessage());
    return new Response("Registration problem", "Failed",false);
    }

}

public function getAppointmentInfo(){
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    try{
    $conn = $this->getConnection();
    $sql = "SELECT a.*, d.fullName AS doctorName
            FROM appointment a
            JOIN doctor d ON d.doctorId = a.doctorId
            WHERE a.accountId = :accountId
            ORDER BY a.apptDate, a.apptTime";
    $pstmt = $conn->prepare($sql);
    $pstmt->execute([
    'accountId'=> $_SESSION['accountId']
    ]);
    $appoinments = $pstmt->fetchAll(PDO::FETCH_ASSOC);
    return $appoinments;
    }catch(PDOException $e){
        http_response_code(500);
        echo json_encode(['status' => 'error', 'message' => 'Database error']);
    }

    }

 
public function updateAppointmentStatus(int $appointmentId, string $status): Response {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    if (empty($_SESSION['accountId'])) {
        return new Response("Please log in first.", "Failed", false);
    }
    if (!in_array($status, ["Confirmed", "Cancelled"], true)) {   
        return new Response("Invalid status.", "Failed", false);
    }

    try {
        $conn = $this->getConnection();
        
        $sql = "UPDATE appointment SET status = :status
                WHERE appointmentId = :appointmentId AND accountId = :accountId AND status <> 'Cancelled'";
        $pstmt = $conn->prepare($sql);
        $pstmt->execute([
            'status'        => $status,
            'appointmentId' => $appointmentId,
            'accountId'     => $_SESSION['accountId'],
        ]);

        if ($pstmt->rowCount() === 0) {   
            return new Response("Appointment not found or can no longer be changed.", "Failed", false);
        }
        return new Response("Appointment updated.", "Success", true);
    } catch (PDOException $e) {
        error_log("Error in updateAppointmentStatus: " . $e->getMessage());
        return new Response("Could not update the appointment.", "Failed", false);
    }
}


public function deleteAppointment(int $appointmentId): Response {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    if (empty($_SESSION['accountId'])) {
        return new Response("Please log in first.", "Failed", false);
    }

    try {
        $conn = $this->getConnection();
        $sql = "DELETE FROM appointment
                WHERE appointmentId = :appointmentId AND accountId = :accountId AND status = 'Cancelled'";
        $pstmt = $conn->prepare($sql);
        $pstmt->execute([
            'appointmentId' => $appointmentId,
            'accountId'     => $_SESSION['accountId'],
        ]);

        if ($pstmt->rowCount() === 0) {
            return new Response("Only your own cancelled appointments can be deleted.", "Failed", false);
        }
        return new Response("Appointment deleted.", "Success", true);
        } catch (PDOException $e) {
        error_log("Error in deleteAppointment: " . $e->getMessage());
        return new Response("Could not delete the appointment.", "Failed", false);
        }
    }   

}

?>
