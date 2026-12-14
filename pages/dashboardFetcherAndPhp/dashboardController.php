<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
header("Content-type:application/json");
require_once __DIR__ . '/../../php/Database.php';

$rawData = file_get_contents("php://input");
$data = json_decode($rawData);
$db = new Database();
$action = $_GET['action'] ?? ($data->action ?? 'login');

try{
 if ($action === 'getAppointmentInfo') {
        $response = $db->getAppointmentInfo();
        http_response_code(200);
}
echo json_encode($response);
}catch(PDOException  $e){
 http_response_code(500);
echo json_encode(new Response($e->getMessage(), "Error", false));
}

?>
