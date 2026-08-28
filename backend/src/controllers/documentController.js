const { runSql, queryOne, queryAll } = require('../config/db');
const runDocumentAgent = require('../agents/documentAgent');

async function uploadDocument(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No document file uploaded' });
    }

    const { workflowId } = req.body;
    const docId = `doc_${Date.now()}`;

    // Execute Document Agent parsing
    const docResult = await runDocumentAgent(docId, req.file.path);

    await runSql(
      `INSERT INTO documents (id, workflow_id, filename, original_name, file_size, mime_type, extracted_data, status, uploaded_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'PROCESSED', CURRENT_TIMESTAMP)`,
      [
        docId,
        workflowId || null,
        req.file.filename,
        req.file.originalname,
        req.file.size,
        req.file.mimetype,
        JSON.stringify(docResult.output)
      ]
    );

    const docRecord = await queryOne('SELECT * FROM documents WHERE id = ?', [docId]);

    res.status(201).json({
      success: true,
      document: docRecord,
      extraction: docResult.output
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getDocumentById(req, res) {
  try {
    const { id } = req.params;
    const doc = await queryOne('SELECT * FROM documents WHERE id = ?', [id]);
    if (!doc) {
      return res.status(404).json({ success: false, message: 'Document not found' });
    }
    res.json({ success: true, document: doc });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  uploadDocument,
  getDocumentById
};
