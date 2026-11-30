<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');

// Database connection
$conn = new mysqli("localhost", "root", "", "wander_app");

// Check connection
if ($conn->connect_error) {
    die(json_encode([
        'success' => false, 
        'message' => 'Database connection failed: ' . $conn->connect_error
    ]));
}

// Get the review ID from POST data
$data = json_decode(file_get_contents('php://input'), true);
$id = isset($data['id']) ? intval($data['id']) : 0;

// Log received data for debugging
error_log("Received delete request for ID: " . $id);

// Validate ID
if ($id <= 0) {
    echo json_encode([
        'success' => false, 
        'message' => 'Invalid review ID: ' . $id
    ]);
    exit;
}

try {
    // Prepare and execute the delete statement
    $stmt = $conn->prepare("DELETE FROM reviews WHERE id = ?");
    if (!$stmt) {
        throw new Exception("Prepare failed: " . $conn->error);
    }
    
    $stmt->bind_param("i", $id);
    $executed = $stmt->execute();
    
    if (!$executed) {
        throw new Exception("Execute failed: " . $stmt->error);
    }

    if ($stmt->affected_rows > 0) {
        echo json_encode([
            'success' => true, 
            'message' => 'Review deleted successfully'
        ]);
    } else {
        echo json_encode([
            'success' => false, 
            'message' => 'No review found with ID: ' . $id
        ]);
    }
} catch (Exception $e) {
    echo json_encode([
        'success' => false, 
        'message' => 'Error: ' . $e->getMessage()
    ]);
} finally {
    if (isset($stmt)) {
        $stmt->close();
    }
    $conn->close();
}
?>