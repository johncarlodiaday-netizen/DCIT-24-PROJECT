<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
header("Content-Type: application/json");

require_once __DIR__ . '/../../php/Authentication.php';

$rawData = file_get_contents("php://input");
$data = json_decode($rawData);
$action = $_GET['action'] ?? ($data->action ?? 'login');

try {
    $auth = new Authentication();

    if ($action === 'logout') {
        $response = $auth->logoutUser();
        http_response_code(200);
    } else {
        if (!is_object($data)) {
            http_response_code(400);
            echo json_encode(new Response("Invalid login request.", "Failed", false));
            exit;
        }

        $response = $auth->loginAuthentication($data);
        if ($response->boolean) {
            session_regenerate_id(true);
            http_response_code(200);
        } else {
            http_response_code(401);
        }
    }

    echo json_encode($response);

} catch (PDOException $e) {
    error_log("Login DB Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(new Response("Database error. Please try again later.", "Error", false));
} catch (Throwable $e) {
    error_log("Login Error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(new Response("An unexpected error occurred.", "Error", false));
}