<?php
$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

$response = [
    'status' => "Succeful",
    'message' => "REGISTEREED SUCCEFULLY",
    'data' => $data
];
$databaseAccess = new Database();

$conn = new mysqli($databaseAccess->getURL(),$databaseAccess->getUSERNAME(),$databaseAccess->getPASSWORD(),$databaseAccess->getDATABASENAME());



?>