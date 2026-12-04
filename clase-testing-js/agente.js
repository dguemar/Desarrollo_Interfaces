// 🕵️ Aquí nacerá el AGENTE RESPUESTA RÁPIDA
// Código de misión: La20SLo10N · Código de agente: RespLAyLO
// Respuesta válida: 'SOS-enviada' · Respuesta inválida: 'SOS-bloqueada'

const CODIGO_MISION = 'La20SLo10N';

function enviarSOS(codigo, nombreClave) {
  if (codigo == undefined) {
    if (nombreClave) {
      return `¡Hola Mundo! : Agente ${nombreClave} al habla...`;
    }

    return '¡Hola Mundo! : Agente anónimo al habla...';
  }

  if (codigo !== CODIGO_MISION) {
    return 'SOS-bloqueada';
  }

  return 'SOS-enviada';
}

module.exports = { enviarSOS };