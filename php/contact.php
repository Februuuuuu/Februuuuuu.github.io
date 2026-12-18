<?php
// Endpoint form kontak. Upload ke hosting PHP (InfinityFree, Hostinger, cPanel, dll).
$cfgFile = file_exists(__DIR__ . '/config.php') ? __DIR__ . '/config.php' : __DIR__ . '/config.sample.php';
$cfg = require $cfgFile;

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: ' . $cfg['allowed_origin']);
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

function out($code, $data) { http_response_code($code); echo json_encode($data); exit; }

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') out(204, []);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'Method not allowed']);

$in = json_decode(file_get_contents('php://input'), true) ?: [];
if (!empty($in['website'])) out(200, ['ok' => true]); // honeypot: bot terdeteksi, pura-pura sukses

$name    = trim(strip_tags($in['name'] ?? ''));
$email   = trim($in['email'] ?? '');
$message = trim(strip_tags($in['message'] ?? ''));

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL))
    out(422, ['ok' => false, 'error' => 'Data tidak valid']);
if (mb_strlen($name) > 80 || mb_strlen($message) > 2000)
    out(422, ['ok' => false, 'error' => 'Teks terlalu panjang']);

// Batasi 1 pesan / 30 detik per sesi
session_start();
if (isset($_SESSION['last']) && time() - $_SESSION['last'] < 30) out(429, ['ok' => false, 'error' => 'Terlalu cepat']);
$_SESSION['last'] = time();

$subject = 'Pesan portofolio dari ' . preg_replace('/[\r\n]+/', ' ', $name);
$body    = "Nama: $name\nEmail: $email\n\n$message\n";
$headers = "From: {$cfg['from_email']}\r\nReply-To: " . preg_replace('/[\r\n]+/', '', $email) . "\r\nContent-Type: text/plain; charset=utf-8";

$sent = mail($cfg['to_email'], $subject, $body, $headers);
out($sent ? 200 : 500, $sent ? ['ok' => true] : ['ok' => false, 'error' => 'Gagal mengirim email']);
