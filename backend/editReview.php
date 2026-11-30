<?php
$conn = new mysqli("localhost", "root", "", "wander_app");
$id = $_POST['id'];
$title = $_POST['title'];
$text = $_POST['text'];
$rating = $_POST['rating'];

if (!empty($_FILES['image']['name'])) {
    $image = $_FILES['image']['name'];
    $target_dir = "uploads/";
    move_uploaded_file($_FILES['image']['tmp_name'], $target_dir . basename($image));
    $conn->query("UPDATE reviews SET title='$title', text='$text', rating='$rating', image='$image' WHERE id=$id");
} else {
    $conn->query("UPDATE reviews SET title='$title',text='$text', rating='$rating' WHERE id=$id");
}
?>