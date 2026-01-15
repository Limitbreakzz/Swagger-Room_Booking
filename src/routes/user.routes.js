const express = require('express');
const app = express.Router();
const controller = require('../controllers/user.controller');

app.get('/',
  // #swagger.tags = ['Users']
  // #swagger.description = 'ดึงข้อมูลผู้ใช้ทั้งหมด'
  controller.getUsers
);

app.get('/:id',
  // #swagger.tags = ['Users']
  // #swagger.description = 'ดึงข้อมูลผู้ใช้ตาม ID'
  controller.getUserById
);

app.post('/',
  // #swagger.tags = ['Users']
  // #swagger.description = 'สร้างผู้ใช้ใหม่'
  controller.createUser
);

app.put('/:id',
  // #swagger.tags = ['Users']
  // #swagger.description = 'แก้ไขข้อมูลผู้ใช้ตาม ID'
  controller.updateUser
);

app.delete('/:id',
  // #swagger.tags = ['Users']
  // #swagger.description = 'ลบผู้ใช้ตาม ID'
  controller.deleteUser
);

module.exports = app;
