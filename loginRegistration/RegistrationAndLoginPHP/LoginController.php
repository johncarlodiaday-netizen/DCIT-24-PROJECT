<?php
header("Content-type:application/json");
require_once __DIR__ . '/../../php/Authentication.php';
require_once __DIR__.'/../../php/Account.php';
require_once __DIR__.'/../../php/Contact.php';
require_once __DIR__.'/../../php/PatientInfo.php';

$rawData = file_get_contents("php://input");
$data = json_decode($rawData);
$auth = new Authentication();

try{
$response = $auth->loginAuthentication($data);
if($response->boolean){
http_response_code(200);
}
else{
    http_response_code(401);
}
echo json_encode($response);
}catch(mysqli_sql_exception $e){
 http_response_code(500);
echo json_encode(new Response($e->getMessage(), "Error", false));
}

?>
