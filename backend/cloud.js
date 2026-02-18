const cloudinary = require('cloudinary').v2;

const uploadMedia = (req, res) => {
    console.log(req.body)
    cloudinary.uploader
        .upload(req.body.mediaFile)
        .then((result) => {
            console.log(result.secure_url)
            const size = `${(result.bytes)/1024}kb`
            res.json({url: result.secure_url, size, filename: result.original_filename})
        })
        .catch(error => console.error(error));
}

module.exports = {uploadMedia}