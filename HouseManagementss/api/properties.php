<?php

header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");

class Property {

    function getAllProperties() {

        include "connection-pdo.php";

        $sql = "SELECT 
                    a.*,
                    b.type_name
                FROM tblproperties a
                INNER JOIN tblpropertytypes b
                ON a.property_type_id = b.type_id
                ORDER BY a.property_name";

        $stmt = $conn->prepare($sql);
        $stmt->execute();

        $rs = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return json_encode($rs);
    }


    function addProperty($json) {

        include "connection-pdo.php";

        $json = json_decode($json, true);

        if (
            empty($json['propertyName']) ||
            empty($json['location']) ||
            empty($json['propertyTypeId']) ||
            $json['bedrooms'] === "" ||
            $json['bathrooms'] === "" ||
            $json['floorArea'] === "" ||
            $json['lotArea'] === "" ||
            $json['price'] === "" ||
            empty($json['status'])
        ) {
            return json_encode(0);
        }

        $sql = "INSERT INTO tblproperties
                (
                    property_name,
                    property_location,
                    property_type_id,
                    bedrooms,
                    bathrooms,
                    floor_area,
                    lot_area,
                    price,
                    property_status
                )
                VALUES
                (
                    :propertyName,
                    :location,
                    :propertyTypeId,
                    :bedrooms,
                    :bathrooms,
                    :floorArea,
                    :lotArea,
                    :price,
                    :status
                )";

        $stmt = $conn->prepare($sql);

        $stmt->bindParam(":propertyName", $json['propertyName']);
        $stmt->bindParam(":location", $json['location']);
        $stmt->bindParam(":propertyTypeId", $json['propertyTypeId']);
        $stmt->bindParam(":bedrooms", $json['bedrooms']);
        $stmt->bindParam(":bathrooms", $json['bathrooms']);
        $stmt->bindParam(":floorArea", $json['floorArea']);
        $stmt->bindParam(":lotArea", $json['lotArea']);
        $stmt->bindParam(":price", $json['price']);
        $stmt->bindParam(":status", $json['status']);

        $stmt->execute();

        $returnValue = 0;

        if ($stmt->rowCount() > 0) {
            $returnValue = 1;
        }

        return json_encode($returnValue);
    }


    function getPropertyTypes() {

        include "connection-pdo.php";

        $sql = "SELECT *
                FROM tblpropertytypes
                ORDER BY type_name";

        $stmt = $conn->prepare($sql);
        $stmt->execute();

        $rs = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return json_encode($rs);
    }
}


// GET
if ($_SERVER['REQUEST_METHOD'] == 'GET') {

    $operation = $_GET['operation'];

    $json = isset($_GET['json'])
        ? $_GET['json']
        : "";


// POST
} else if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $operation = $_POST['operation'];

    $json = isset($_POST['json'])
        ? $_POST['json']
        : "";
}


$property = new Property();

switch ($operation) {

    case "getAllProperties":
        echo $property->getAllProperties();
        break;

    case "addProperty":
        echo $property->addProperty($json);
        break;

    case "getPropertyTypes":
        echo $property->getPropertyTypes();
        break;
}

?>