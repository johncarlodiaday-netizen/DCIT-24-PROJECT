<?php
header("Content-type:application/json");
require_once __DIR__ . '/../../php/Authentication.php';
require_once __DIR__.'/../../php/Account.php';

$rawData = file_get_contents("php://input");
$data = json_decode($rawData);
$auth = new Authentication();

try{
$accountInfo = new Account($data->regUsername,$data->regPassword,$data->email);
echo json_encode($auth->registrationAuthentication($accountInfo));

}catch(mysqli_sql_exception $e){
 http_response_code(500);
 echo json_encode($e->getMessage());
}




?>
