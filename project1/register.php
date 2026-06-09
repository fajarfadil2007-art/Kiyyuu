<?php 
require 'koneksi.php';
$username = $_POST['Username'];
$Email = $_POST['Email'];
$password = $_POST['Password'];

$query_sql = "INSERT INTO tb_induk (Username, Email, Password)
			VALUES ('$username', '$Email', '$password')";

if(mysqli_query($conn, $query_sql)) {
	header("Location: box dalam box.html");
} else {
	echo "Pendaftaran Gagal : " . mysql_error($conn);
}