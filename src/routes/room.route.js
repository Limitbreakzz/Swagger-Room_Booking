const express = require('express');
const app = express.Router();
const controller = require('../controllers/room.controller');

app.get('/',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'ดึงข้อมูลห้องทั้งหมด'
  controller.getRooms
);

app.get('/q/projection',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'ดึงข้อมูลห้องแบบเลือกเฉพาะบางคอลัมน์'
  controller.qProjection
);

app.get('/q/capacity',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'ค้นหาห้องตามความจุ'
  controller.qCapacity
);

app.get('/q/name-like',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'ค้นหาห้องจากชื่อ (LIKE)'
  controller.qNameLike
);

app.get('/q/not-building',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'ค้นหาห้องที่ไม่อยู่ในตึกที่กำหนด'
  controller.qNotBuilding
);

app.get('/q/sort',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'เรียงลำดับข้อมูลห้อง'
  controller.qSort
);

app.get('/report/active-capacity',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'รายงานความจุห้องที่เปิดใช้งาน'
  controller.reportActiveCapacity
);

app.get('/report/building-roomlist',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'รายงานรายการห้องตามตึก'
  controller.reportBuildingRoomList
);

app.post('/',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'เพิ่มข้อมูลห้อง'
  controller.createRoom
);

app.put('/:id',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'แก้ไขข้อมูลห้องตาม ID'
  controller.updateRoom
);

app.delete('/:id',
  // #swagger.tags = ['Rooms']
  // #swagger.description = 'ลบข้อมูลห้องตาม ID'
  controller.deleteRoom
);

module.exports = app;
