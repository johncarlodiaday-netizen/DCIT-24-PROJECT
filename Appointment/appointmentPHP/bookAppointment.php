<?php
session_start();
if (empty($_SESSION['accountId'])) {
    fail("Please log in first to book an appointment.", 401);
}
// Same stuff sa getAvailability.php... ps: header converted to json then slots for the time na available for booking
header("Content-Type: application/json");
date_default_timezone_set("Asia/Manila");
require_once __DIR__ . '/../../php/Database.php';

$slots = [
    "08:00:00" => "8:00 AM",
    "10:00:00" => "10:00 AM",
    "13:00:00" => "1:00 PM",
    "15:00:00" => "3:00 PM",
];

// Somewhat try catch siya pero panimula lang para macheck if may error and di na paulit-ulit ilalagay
function fail(string $message, int $code = 400) {
    http_response_code($code);
    echo json_encode(["status" => "Failed", "message" => $message]);
    exit;
}

// Instead of GET naging POST then instead of encode naging decode meaning JSON to PHP array, if statement to check if may laman
$data = json_decode(file_get_contents("php://input"), true);
if (!is_array($data)) fail("Invalid form data.");

// Setting variables for the data na sinend sa POST request, if wala laman then empty string
$consultType = trim($data["consultType"] ?? "");
$patientType = trim($data["patientType"] ?? "");
$firstName   = trim($data["apFirstName"] ?? "");
$lastName    = trim($data["apLastName"] ?? "");
$email       = trim($data["apEmail"] ?? "");
$mobile      = trim($data["apMobile"] ?? "");
$service     = trim($data["service"] ?? "");
$apptDate    = trim($data["apptDate"] ?? "");
$apptTime    = trim($data["apptTime"] ?? "");
$reason      = substr(trim($data["reason"] ?? ""), 0, 300);
$doctorRaw   = (string) ($data["doctor"] ?? "");
$doctorId    = ctype_digit($doctorRaw) ? (int) $doctorRaw : 0;

// Check if may laman mga required fields, using built-in php functions to check as well as regex for mobile number, also checks if valid yung time na nilagay
if ($firstName === "" || $lastName === "" || $service === "" || $patientType === "") fail("Please fill in all required fields.");
if (!in_array($consultType, ["Online", "Face-to-face"], true)) fail("Choose a type of check-up.");
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail("Enter a valid email address.");
if (!preg_match('/^09[0-9]{9}$/', $mobile)) fail("Mobile number must be 11 digits starting with 09.");
if (!isset($slots[$apptTime])) fail("Please choose a valid time.");


// Checks today's date and compares sa sinend sa POST request, prompts the user to choose a date from tomorrow onwards, also checks if the day is Sunday since closed on Sundays
$d = DateTime::createFromFormat("Y-m-d", $apptDate);
if (!$d || $d->format("Y-m-d") !== $apptDate || $apptDate <= date("Y-m-d")) fail("Please choose a date from tomorrow onwards.");
if ($d->format("N") == 7) fail("The clinic is closed on Sundays.");
if (empty($_SESSION['accountId'])) {
    fail("Please log in first to book an appointment.", 401);
}

// Checks doctor availability for specific date and time, if not then prompts user na pumili ng ibang doctor
try {
    $conn = (new Database())->getConnection();
    $sql = "SELECT d.doctorId, d.fullName, d.roleTitle
            FROM doctor d
            JOIN doctoravailability a ON a.doctorId = d.doctorId AND a.dayOfWeek = :day
            WHERE FIND_IN_SET(:service, d.services) > 0
              AND d.doctorId NOT IN (SELECT doctorId FROM appointment WHERE apptDate = :date AND apptTime = :time)";
    $params = ["day" => (int) $d->format("N"), "service" => $service, "date" => $apptDate, "time" => $apptTime];

    if ($doctorId > 0) {
        $sql .= " AND d.doctorId = :doctorId";
        $params["doctorId"] = $doctorId;
    }
    $sql .= " ORDER BY d.fullName LIMIT 1";

    $stmt = $conn->prepare($sql);
    $stmt->execute($params);
    $doctor = $stmt->fetch();
    if (!$doctor) fail("Sorry, that doctor or time is no longer available. Please pick another.", 409);

    
    $insert = $conn->prepare(
        "INSERT INTO appointment
         (accountId, doctorId, service, consultType, patientType, firstName, lastName, email, mobile, apptDate, apptTime, reason)
         VALUES
         (:accountId ,:doctorId, :service, :consultType, :patientType, :firstName, :lastName, :email, :mobile, :apptDate, :apptTime, :reason)"
    );
    

    $insert->execute([
        "accountId"   => $_SESSION['accountId'],
        "doctorId"    => $doctor["doctorId"],
        "service"     => $service,
        "consultType" => $consultType,
        "patientType" => $patientType,
        "firstName"   => $firstName,
        "lastName"    => $lastName,
        "email"       => $email,
        "mobile"      => $mobile,
        "apptDate"    => $apptDate,
        "apptTime"    => $apptTime,
        "reason"      => ($reason === "") ? null : $reason,
    ]);

    
    echo json_encode([
        "status"  => "Success",
        "message" => "Your appointment has been booked.",
        "appointment" => [
            "referenceNo" => "APT-" . str_pad($conn->lastInsertId(), 5, "0", STR_PAD_LEFT),
            "patient"     => "$firstName $lastName",
            "service"     => $service,
            "consultType" => $consultType,
            "doctor"      => $doctor["fullName"] . " (" . $doctor["roleTitle"] . ")",
            "date"        => $d->format("l, F j, Y"),
            "time"        => $slots[$apptTime],
            "status"      => "Pending",
        ],
    ]);

} catch (PDOException $e) {
    if ($e->getCode() === "23000") fail("Someone just booked that slot. Please choose another time.", 409);
    error_log("bookAppointment: " . $e->getMessage());
    fail("Booking problem. Please try again.", 500);
}
?>
