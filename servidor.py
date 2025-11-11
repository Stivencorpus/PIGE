import http.server
import socketserver
import socket

# Obtener la IP local de la computadora
def get_local_ip():
    try:
        # Conectarse a un servidor externo para obtener la IP local
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except:
        return "127.0.0.1"

PORT = 8000
local_ip = get_local_ip()

print("🚀 INSTRUCCIONES PARA ACCEDER DESDE EL MÓVIL:")
print("=" * 50)
print(f"📍 En tu COMPUTADORA ve a: http://localhost:{PORT}")
print(f"📱 En tu MÓVIL ve a: http://{local_ip}:{PORT}")
print("=" * 50)
print("✅ Servidor ejecutándose...")
print("⏹️  Presiona Ctrl+C para detener")

# Configurar el servidor
Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n⏹️  Servidor detenido")