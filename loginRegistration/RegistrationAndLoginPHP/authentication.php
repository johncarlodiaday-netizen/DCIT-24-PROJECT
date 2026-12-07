<?php
header("Content-Type: application/json");

// 1. Read the incoming JSON from JavaScript
$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

$username = $data['username'] ?? '';
$password = $data['password'] ?? '';

// 2. Send a response back to JavaScript
if ($username === "admin" && $password === "1234") {
    echo json_encode(["status" => "success", "message" => "Welcome, $username!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Invalid credentials."]);
}
?>