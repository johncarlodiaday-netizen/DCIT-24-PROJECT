<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
header("Content-type:application/json");
require_once __DIR__ . '/../../php/Database.php';
require_once __DIR__ . '/../../php/Response.php';  

$rawData = file_get_contents("php://input");
$data = json_decode($rawData);
$db = new Database();
$action = $_GET['action'] ?? ($data->action ?? 'login');

try{
    if ($action === 'getAppointmentInfo') {
        $response = $db->getAppointmentInfo();
        http_response_code(200);
    } elseif ($action === 'updateAppointmentStatus') {          // UPDATE
        $response = $db->updateAppointmentStatus((int) ($data->appointmentId ?? 0), (string) ($data->status ?? ''));
        http_response_code($response->boolean ? 200 : 400);
    } elseif ($action === 'deleteAppointment') {                // DELETE
        $response = $db->deleteAppointment((int) ($data->appointmentId ?? 0));
        http_response_code($response->boolean ? 200 : 400);
    } else {
        $response = new Response("Unknown action", "Failed", false);
        http_response_code(400);
    }
    echo json_encode($response);
}catch(PDOException $e){
    http_response_code(500);
    echo json_encode(new Response($e->getMessage(), "Error", false));
}

?>
