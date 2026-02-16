const router = require('express').Router();
// const connection = require('../include/dbconnection');
const loginService = require('../services/LoginService');
router.post('/', (req, res) => {
    loginService.login(req.body.email, req.body.password).then((user) => {
        res.status(200).json({ status: 'success', data: user });
    }).catch((err) => {
        res.status(401).json({ status: 'error', message: err });
    });
});
router.post('/changePassword', (req, res) => {
    loginService.changePassword(req.body.uid, req.body.oldPassword, req.body.newPassword).then((message) => {
        res.status(200).json({ status: 'success', message: message });
    }).catch((err) => {
        res.status(400).json({ status: 'error', message: err });
    }
    );
});

module.exports = router;



