const nodemailer = require('nodemailer');
require('dotenv').config();


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

function enviarInasistencia(destinatario, nombre) {
  const mailOptions = {
    from: `"IED LA MAGDALENA" <${process.env.EMAIL_USER}>`,
    to: destinatario,
    subject: 'Notificación de inasistencia',
    html: `<h3>Hola ${nombre},</h3><p>¡Queremos notificarte de que el estudiante (nombre de estudiante) presentó una inasistencia el dia de hoy!

En el caso de que la inasistencia ya sea de su conocimiento por favor comunicarse con alguno de los coordinadores para justificarla

Saludos cordiales,
IED La Magdalena</p>`
  };

  return transporter.sendMail(mailOptions);
}

function enviarObservacion(padre_correo, padre_nombre_completo, nombreEstudiante) {
  const mailOptions = {
    from: `"IED LA MAGDALENA" <${process.env.EMAIL_USER}>`,
    to: padre_correo,
    subject: 'Notificación de observación',
    html: `<h3>Hola ${padre_nombre_completo},</h3>
           <p>El/La estudiante <b>${nombreEstudiante}</b> ha recibido una observación.</p>
           <p>Revisa la plataforma para más detalles.</p>
           <p>Saludos,<br>IED La Magdalena</p>`
  };
  
  return transporter.sendMail(mailOptions);
}



module.exports = { enviarInasistencia, enviarObservacion };
