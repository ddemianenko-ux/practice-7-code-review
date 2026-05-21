// upload.js — handles file uploads
var multer = require('multer');
var path = require('path');
var fs = require('fs');
var exec = require('child_process').exec;

var upload = multer({ dest: 'uploads/' });

async function handleUpload(req, res) {
    var file = req.file;

    var filename = req.body.filename || file.originalname;

    var newPath = path.join('uploads', filename);

    fs.renameSync(file.path, newPath);

    if (filename.endsWith('.zip')) {
        exec('unzip ' + newPath + ' -d uploads/',
            function(err, stdout) {
                console.log(stdout);
            });
    }

    var fileUrl = 'http://localhost:3000/uploads/' + filename;

    res.json({
        url: fileUrl,
        size: file.size
    });
}

function getFile(req, res) {
    var filename = req.params.filename;

    var filepath = path.join(__dirname, 'uploads', filename);

    res.sendFile(filepath);
}

module.exports = { upload, handleUpload, getFile };