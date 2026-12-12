<?php
header("Content-type:application/json");
require_once __DIR__ . '/../../php/Authentication.php';
require_once __DIR__.'/../../php/Account.php';
require_once __DIR__.'/../../php/Contact.php';
require_once __DIR__.'/../../php/PatientInfo.php';

$rawData = file_get_contents("php://input");// eto ang tatanggap ng fetch
$data = json_decode($rawData);//
$auth = new Authentication();

try{
$accountInfo = new Account($data->regUsername,
                           $data->regPassword,
                           $data->email);

$contactInfo = new Contact($data->email,
                           $data->mobile,
                           $data->street,
                           $data->barangay,
                           $data->city,
                           $data->province,
                           $data->zip);

$patientInfo =  new PatientInfo(
                                $data->firstName,
                                $data->middleName,
                                $data->lastName,
                                $data->suffix,
                                $data->birthDate,
                                $data->sex,
                                $data->civilStatus,
                                $data->nationality,
                                $data->idType,
                                $data->idNumber,
                                $data->emergencyName,
                                $data->emergencyRelation,
                                $data->emergencyMobile);


echo json_encode($auth->registrationAuthentication($accountInfo,$contactInfo,$patientInfo));

}catch(mysqli_sql_exception $e){
 http_response_code(500);
 echo json_encode($e->getMessage());
}




?>
