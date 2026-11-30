<?php
$host = 'localhost';
$user = 'root';
$pass = '';
$dbname = 'wander_app'; 

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$title = isset($_POST['title']) ? $_POST['title'] : '';
$text = isset($_POST['text']) ? $_POST['text'] : '';
$rating = isset($_POST['rating']) ? $_POST['rating'] : '';
$image = null;

if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
    $image = basename($_FILES['image']['name']);
    $targetPath = "uploads/" . $image;
    move_uploaded_file($_FILES['image']['tmp_name'], $targetPath);
}

$sql = "INSERT INTO reviews (title, text, rating, image) VALUES ('$title', '$text', '$rating', '$image')";
$conn->query($sql);

$conn->close();
?>