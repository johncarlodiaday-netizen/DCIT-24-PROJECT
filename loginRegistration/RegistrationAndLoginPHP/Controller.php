<?php
header("Content-type:application/json");
require_once __DIR__ . '/../../php/Database.php';
require_once __DIR__ . 'authentication.php';

$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

$response = [
    'status' => "Succeful",
    'message' => "REGISTEREED SUCCEFULLY"
    ];
try{


 http_response_code(200);
 echo json_encode($response);

}catch(mysqli_sql_exception $e){
 http_response_code(500);
 echo json_encode($response,$e->getMessage());
}




?>
