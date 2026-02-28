const PDFDocument = require('pdfkit');

const generatePrescriptionPDF = (prescription, patient, doctor, stream) => {
  const doc = new PDFDocument({ margin: 50 });

  doc.pipe(stream);

  // Header
  doc
    .fillColor('#444444')
    .fontSize(20)
    .text('AI CLINIC MANAGEMENT', 110, 57)
    .fontSize(10)
    .text('Smart Diagnosis & Healthcare', 110, 80)
    .text('123 Medical Plaza, Health City', 110, 95)
    .moveDown();

  doc.lineCap('butt').moveTo(50, 115).lineTo(550, 115).stroke();

  // Patient & Doctor Info
  doc
    .fontSize(12)
    .text(`Prescription ID: ${prescription._id}`, 50, 130)
    .text(`Date: ${new Date(prescription.createdAt).toLocaleDateString()}`, 50, 145)
    .text(`Patient: ${patient.name}`, 50, 170)
    .text(`Age/Gender: ${patient.age} / ${patient.gender}`, 50, 185)
    .text(`Doctor: Dr. ${doctor.name}`, 350, 170)
    .moveDown();

  doc.lineCap('butt').moveTo(50, 210).lineTo(550, 210).stroke();

  // Medicines Table
  doc.fontSize(14).font('Helvetica-Bold').text('Medicines', 50, 230);
  
  let y = 260;
  doc.fontSize(10).font('Helvetica-Bold');
  doc.text('Medicine Name', 50, y);
  doc.text('Dosage', 250, y);
  doc.text('Duration', 400, y);
  
  doc.lineCap('butt').moveTo(50, y + 15).lineTo(550, y + 15).stroke();
  
  y += 30;
  doc.font('Helvetica');
  prescription.medicines.forEach((med) => {
    doc.text(med.name, 50, y);
    doc.text(med.dosage, 250, y);
    doc.text(med.duration, 400, y);
    y += 20;
  });

  // Instructions
  if (prescription.instructions) {
    y += 20;
    doc.fontSize(12).font('Helvetica-Bold').text('Instructions:', 50, y);
    doc.fontSize(10).font('Helvetica').text(prescription.instructions, 50, y + 20);
  }

  // Footer
  const footerY = 700;
  doc.lineCap('butt').moveTo(50, footerY).lineTo(550, footerY).stroke();
  doc
    .fontSize(10)
    .text('This is a digitally generated prescription.', 50, footerY + 15, { align: 'center', width: 500 });

  doc.end();
};

module.exports = { generatePrescriptionPDF };
