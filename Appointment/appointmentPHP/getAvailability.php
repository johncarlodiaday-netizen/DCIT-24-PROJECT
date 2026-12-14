<?php

// Sineset yung header as json para magets ng browser na json yung response
header ("Content-Type: application/json");
date_default_timezone_set("Asia/Manila");
require_once __DIR__ . '/../../php/Database.php';

// Dito nakalagay yung mga available time named as slots
$slots = [
  "08:00:00" => "8:00 AM",
  "10:00:00" => "10:00 AM",
  "13:00:00" => "1:00 PM",
  "15:00:00" => "3:00 PM",
];

// Setting variable names para sa service tsaka date tapos naka set as ?? pag walang laman yung GET request
$service = $_GET["service"] ?? "";
$date = $_GET["date"] ?? "";

// Pinasok sa variable d yung date na sinend sa GET request then check if valid na date yung nakalagay, if not, may mga error code
$d = DateTime::createFromFormat("Y-m-d", $date);
if ($service === "" || !$d || $d->format("Y-m-d") !== $date) {
  http_response_code(400);
  echo json_encode(["doctors" => [], "message" => "Choose a service and a valid date."]);
  exit;
}

// Kunin kung anong date yung napasa date variable then format as integer para maread ng sql query
$dayOfWeek = (int) $d->format("N");
// Standard connection para mastart mga query sa database
try{
$conn = (new Database())->getConnection();

// SQL query para kunin yung mga doctors na available sa specific na araw at may specific na service
$sql = "SELECT d.doctorId, d.fullName, d.roleTitle
        FROM doctor d
        JOIN doctoravailability a ON a.doctorId = d.doctorId
        WHERE a.dayOfWeek = :day
          AND FIND_IN_SET(:service, d.services) > 0
        ORDER BY d.fullName";
$stmt = $conn->prepare($sql);                      
$stmt->execute(["day" => $dayOfWeek, "service" => $service]);
$doctors = $stmt->fetchAll();                      

// SQL query para kunin yung mga appointment na naka book na sa specific na date
$stmt = $conn->prepare("SELECT doctorId, apptTime 
                        FROM appointment 
                        WHERE apptDate = :date");
$stmt->execute(["date" => $date]);
$taken = [];
foreach ($stmt->fetchAll() as $row) {
    $taken[$row["doctorId"] . "|" . $row["apptTime"]] = true;   
}

// Nagloloop sa lahat ng doctors para kunin yung mga free slots nila sa specific na date
$result = [];
foreach ($doctors as $doctor) {
    $freeSlots = [];
    foreach ($slots as $time => $label) {
        if (!isset($taken[$doctor["doctorId"] . "|" . $time])) {  
            $freeSlots[] = ["time" => $time, "label" => $label];
        }
    }
    $result[] = [
        "doctorId"  => (int) $doctor["doctorId"],
        "fullName"  => $doctor["fullName"],
        "roleTitle" => $doctor["roleTitle"],
        "freeSlots" => $freeSlots,
    ];
}
echo json_encode(["doctors" => $result]);          
}catch(PDOException $e){
 echo json_encode($e->getMessage());
}
?>


