# Script para crear usuarios de prueba en FreeLink

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "CREACIÓN DE USUARIOS DE PRUEBA" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:5021/api/auth"

# Función para crear usuario
function Create-TestUser {
    param (
        [string]$Email,
        [string]$Password,
        [string]$FirstName,
        [string]$LastName,
        [string]$PhoneNumber,
        [string]$Country,
        [string]$City,
        [string]$UserType
    )

    $body = @{
        email = $Email
        password = $Password
        firstName = $FirstName
        lastName = $LastName
        phoneNumber = $PhoneNumber
        country = $Country
        city = $City
        userType = $UserType
    } | ConvertTo-Json

    Write-Host "Creando usuario: $Email ($UserType)..." -ForegroundColor Yellow

    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/register" `
            -Method Post `
            -ContentType "application/json" `
            -Body $body

        Write-Host "✓ Usuario creado exitosamente!" -ForegroundColor Green
        Write-Host "  UserID: $($response.data.userId)" -ForegroundColor Gray
        Write-Host "  Email: $($response.data.email)" -ForegroundColor Gray
        Write-Host "  Tipo: $($response.data.userType)" -ForegroundColor Gray
        Write-Host ""
        return $true
    }
    catch {
        $statusCode = $_.Exception.Response.StatusCode.Value__
        Write-Host "✗ Error al crear usuario" -ForegroundColor Red
        
        if ($statusCode -eq 400) {
            Write-Host "  Posible causa: Usuario ya existe o datos inválidos" -ForegroundColor Yellow
        }
        
        try {
            $errorResponse = $_.ErrorDetails.Message | ConvertFrom-Json
            Write-Host "  Mensaje: $($errorResponse.message)" -ForegroundColor Gray
        }
        catch {
            Write-Host "  Detalles: $($_.Exception.Message)" -ForegroundColor Gray
        }
        
        Write-Host ""
        return $false
    }
}

# Crear usuarios de prueba
Write-Host "Intentando crear usuarios de prueba..." -ForegroundColor Cyan
Write-Host ""

# Usuario Cliente
$clienteCreado = Create-TestUser `
    -Email "cliente@test.com" `
    -Password "Test123!" `
    -FirstName "Usuario" `
    -LastName "Cliente" `
    -PhoneNumber "+1234567890" `
    -Country "Estados Unidos" `
    -City "Nueva York" `
    -UserType "Cliente"

# Usuario Freelancer
$freelancerCreado = Create-TestUser `
    -Email "freelancer@test.com" `
    -Password "Test123!" `
    -FirstName "Usuario" `
    -LastName "Freelancer" `
    -PhoneNumber "+1234567891" `
    -Country "México" `
    -City "Ciudad de México" `
    -UserType "Freelancer"

# Usuario Admin
$adminCreado = Create-TestUser `
    -Email "admin@test.com" `
    -Password "Test123!" `
    -FirstName "Usuario" `
    -LastName "Admin" `
    -PhoneNumber "+1234567892" `
    -Country "España" `
    -City "Madrid" `
    -UserType "Administrador"

# Resumen
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "RESUMEN" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

if ($clienteCreado) {
    Write-Host "✓ Cliente: cliente@test.com / Test123!" -ForegroundColor Green
} else {
    Write-Host "✗ Cliente: No se pudo crear" -ForegroundColor Red
}

if ($freelancerCreado) {
    Write-Host "✓ Freelancer: freelancer@test.com / Test123!" -ForegroundColor Green
} else {
    Write-Host "✗ Freelancer: No se pudo crear" -ForegroundColor Red
}

if ($adminCreado) {
    Write-Host "✓ Admin: admin@test.com / Test123!" -ForegroundColor Green
} else {
    Write-Host "✗ Admin: No se pudo crear" -ForegroundColor Red
}

Write-Host ""
Write-Host "Ahora puedes usar estas credenciales en:" -ForegroundColor Cyan
Write-Host "http://localhost:3000/login" -ForegroundColor White
Write-Host ""
