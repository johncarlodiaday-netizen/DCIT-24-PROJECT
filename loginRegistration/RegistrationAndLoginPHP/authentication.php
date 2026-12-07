<?php
// 1. Read the incoming JSON from JavaScript
$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

$response = [
    'status' => "Succeful",
    'message' => "REGISTEREED SUCCEFULLY",
    'data' => $data
];

if($data){
    header("Content-Type: application/json");
    json_encode($response);
}

?>