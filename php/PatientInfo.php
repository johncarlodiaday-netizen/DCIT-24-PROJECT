<?php
class PatientInfo{
private string $firstName;
private ?string $middleName;
private string $lastName;
private ?string $suffix;
private string $birthDate;
private string $sex;
private string $civilStatus;
private string $nationality;
private string $idType;
private string $idNumber;

private string $emergencyName;
private ?string $emergencyRelation;
private string $emergencyMobile;


public function __construct(
string $firstName,
?string $middleName,
string $lastName,
?string $suffix,
string $birthDate,
string $sex,
string $civilStatus, 
string $nationality,
string $idType,
string $idNumber,
string $emergencyName,
?string $emergencyRelation,
string $emergencyMobile){
$this->firstName        = $firstName;
$this->middleName       = $middleName;
$this->lastName         = $lastName;
$this->suffix           = $suffix;
$this->birthDate        = $birthDate;
$this->sex              = $sex;
$this->civilStatus      = $civilStatus;
$this->nationality      = $nationality;
$this->idType           = $idType;
$this->idNumber         =$idNumber;
$this->emergencyName    =$emergencyName;
$this->emergencyRelation=$emergencyRelation;
$this->emergencyMobile  =$emergencyMobile;

    }


}

?>