using BCrypt.Net;

var password = "Test123!";
var hash = BCrypt.HashPassword(password);

Console.WriteLine("=================================");
Console.WriteLine("HASH BCRYPT GENERADO");
Console.WriteLine("=================================");
Console.WriteLine($"Password: {password}");
Console.WriteLine($"Hash: {hash}");
Console.WriteLine("=================================");
Console.WriteLine();
Console.WriteLine("Usa este hash en el INSERT SQL:");
Console.WriteLine(hash);
