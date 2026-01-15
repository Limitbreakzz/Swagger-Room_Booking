const prisma = require("../prisma");

// GET /rooms
exports.getRooms = async (req, res) => {
  try {
    const rooms = await prisma.room.findMany({
      select: { id: true, name: true, building: true, capacity: true },
      // where: { id: { not: 2} },
    });

    res.json({
      status: "success",
      message: "Rooms retrieved successfully",
      data: rooms,
    });
  } catch (error) {
    console.error("Error fetching rooms:", error);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: { detail: "Unable to fetch rooms" },
    });
  }
};

// GET /rooms/:id
exports.getRoomById = async (req, res) => {
  const roomId = parseInt(req.params.id, 10);

  if (isNaN(roomId)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid room id",
    });
  }

  try {
    const room = await prisma.room.findUnique({
      // select: {id:true, name:true , building:true },
      where: { id: roomId },
    });

    if (!room) {
      return res.status(404).json({
        status: "error",
        message: "Room not found",
      });
    }

    res.json({
      status: "success",
      message: "Room retrieved successfully",
      data: room,
    });
  } catch (error) {
    console.error("Error fetching room:", error);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: { detail: "Unable to fetch room" },
    });
  }
};

// POST /rooms
exports.createRoom = async (req, res) => {
  const { name, building, capacity } = req.body;

  if (!name || typeof capacity !== "number") {
    return res.status(400).json({
      status: "error",
      message: "Invalid request body",
      error: {
        detail: "name is required and capacity must be a number",
      },
    });
  }

  try {
    const newRoom = await prisma.room.create({
      data: {
        name,
        building: building || null,
        capacity,
      },
    });

    res.status(201).json({
      status: "success",
      message: "Room created successfully",
      data: newRoom,
    });
  } catch (error) {
    console.error("Error creating room:", error);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: { detail: "Unable to create room" },
    });
  }
};

// PUT /rooms/:id
exports.updateRoom = async (req, res) => {
  const roomId = parseInt(req.params.id, 10);
  const { name, building, capacity, isActive } = req.body;

  if (isNaN(roomId)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid room id",
    });
  }

  if (!name || typeof capacity !== "number") {
    return res.status(400).json({
      status: "error",
      message: "Invalid request body",
      error: {
        detail: "name is required and capacity must be a number",
      },
    });
  }

  try {
    const updatedRoom = await prisma.room.update({
      where: { id: roomId },
      data: {
        name,
        building: building ?? null,
        capacity,
        isActive: typeof isActive === "boolean" ? isActive : undefined,
      },
    });

    res.json({
      status: "success",
      message: "Room updated successfully",
      data: updatedRoom,
    });
  } catch (error) {
    console.error("Error updating room:", error);

    // Prisma error: record not found
    if (error.code === "P2025") {
      return res.status(404).json({
        status: "error",
        message: "Room not found",
      });
    }

    res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: { detail: "Unable to update room" },
    });
  }
};
// DELETE /rooms/:id
exports.deleteRoom = async (req, res) => {
  const roomId = parseInt(req.params.id, 10);

  if (isNaN(roomId)) {
    return res.status(400).json({
      status: "error",
      message: "Invalid room id",
    });
  }

  try {
    const deletedRoom = await prisma.room.delete({
      where: { id: roomId },
    });

    res.json({
      status: "success",
      message: "Room deleted successfully",
      data: deletedRoom,
    });
  } catch (error) {
    console.error("Error deleting room:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        status: "error",
        message: "Room not found",
      });
    }

    res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: { detail: "Unable to delete room" },
    });
  }
};

exports.getRoomsByCapacity = async (req, res) => {
  const capacity = parseInt(req.params.capacity, 0);
  const rooms = await prisma.room.findMany({
    where: { capacity: { gte: capacity } },
  });

  res.json({
    status: "success",
    message: "Room retrieved successfully",
    data: rooms,
  });
};

exports.getRoomsByCapacityRange = async (req, res) => {
  const min = parseInt(req.params.min, 0);
  const max = parseInt(req.params.max, 0);
  const rooms = await prisma.room.findMany({
    where: { capacity: { gte: min, lte: max } }, // between min and max
    orderBy: { capacity: "desc" },
  });

  res.json({
    status: "success",
    message: "Rooms retrieved successfully",
    data: rooms,
  });
};

exports.qProjection = async (req, res) => {
  try {
    const select = {
      id: true,
      name: true,
      building: true,
      isActive: true,
    };
    const rooms = await prisma.room.findMany({ select });

    res.json({
      status: "success",
      concept: "projection (select)",
      select,
      data: rooms,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Projection query failed",
    });
  }
};

exports.qCapacity = async (req, res) => {
  try {
    const min = req.query.min ? Number(req.query.min) : undefined;
    const max = req.query.max ? Number(req.query.max) : undefined;

    const where = {
      capacity: {
        ...(min !== undefined ? { gte: min } : {}),
        ...(max !== undefined ? { lte: max } : {}),
      },
    };

    const rooms = await prisma.room.findMany({ where });

    res.json({
      status: "success",
      concept: "where + number operators",
      where,
      data: rooms,
    });
  } catch (error) {
    res.status(500)({
      status: "error",
      message: "Capacity query failed",
    });
  }
};

exports.qNameLike = async (req, res) => {
  try {
    const { contains, startsWith, endsWith } = req.query;

    const where = {
      ...(contains && {
        name: { contains, mode: "insensitive" },
      }),
      ...(startsWith && {
        name: { startsWith, mode: "insensitive" },
      }),
      ...(endsWith && {
        name: { endsWith, mode: "insentitive" },
      }),
    };

    const rooms = await prisma.room.findMany({ where });

    res.json({
      status: "success",
      concept: "where + text operators",
      where,
      data: rooms,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Name-like query failed",
    });
  }
};

exports.qNotBuilding = async (req, res) => {
  try {
    const b = req.query.b;

    const where = {
      building: { not: b },
    };

    const rooms = await prisma.room.findMany({ where });

    res.json({
      status: "success",
      concept: "where + not (!=)",
      where,
      data: rooms,
    });
  } catch (error) {
    res.status(500)({
      status: "error",
      message: "Not-building query failed",
    });
  }
};

exports.qSort = async (req, res) => {
  try {
    const by = req.query.by || "id";
    const dir = req.query.dir === "desc" ? "desc" : "asc";

    const allowedFields = ["id", "name", "capacity", "createdAt", "updateAt"];

    const sortField = allowedFields.includes(by) ? by : "id";

    const orderBy = { [sortField]: dir };

    const rooms = await prisma.room.findMany({ orderBy });

    res.json({
      status: "success",
      concept: "orderBy (sorting)",
      orderBy,
      data: rooms,
    });
  } catch (error) {
    res.status(500)({
      status: "error",
      message: "Sort query failed",
    });
  }
};

exports.reportActiveCapacity = async (req, res) => {
  try {
    const rooms = await prisma.room.findMany({
      where: {
        isActive: true,
        capacity: {
          gte: 30,
        },
      },
      select: {
        id: true,
        name: true,
        capacity: true,
      },
      orderBy: {
        capacity: "desc",
      },
    });

    res.json({
      status: "success",
      concept: "report: active rooms with capacity >= 30",
      data: rooms,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Active capacity query failed",
    });
  }
};

exports.reportBuildingRoomList = async (req, res) => {
  try {
    const { building } = req.query; 
    
    if(!building) {
      return res.status(400).json({
        status: 'error',
        message: 'Required to specify building',
      });
    }

    const rooms = await prisma.room.findMany({
      where: {
          building,
      },
      select: {
        id: true,
        name: true,
        isActive: true,
      },
      orderBy: {
        name: "asc",
      },
    });
    
    res.json({
      status: "success",
      concept: "report: room list by building (exact match)",
      building,
      data: rooms,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Building room-list query failed",
    });
  }
};
