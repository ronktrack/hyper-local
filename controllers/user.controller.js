const userModel = require("../models/user.model");

async function userList(req, res, next) {
  try {
    const { limit, page } = req.body;
    const pageNum = parseInt(page) || 1;
    const docLimit = parseInt(limit) || 10;

    const documents = await userModel
      .find({ isDeleted: false })
      .skip((page - 1) * docLimit)
      .limit(docLimit)
      .toArray();

    const totalDocuments = await userModel.countDocuments();

    res.status(200).json({
      message: "User list fetched successfully",
      data: {
        pageNumber: pageNum,
        docLimit,
        totalPages: Math.ceil(totalDocuments / docLimit),
        documents,
      },
    });
  } catch (error) {
    console.error(error);
  }
}

async function editProfile(req, res, next) {
  try {
    const { id } = req.params;
    const { userName, email } = req.body;

    const userUpdate = await userModel.findByIdAndUpdate(
      id,
      {
        userName,
        email,
      },
      { new: true }
    );

    if (userUpdate) {
      res
        .status(200)
        .json({ message: "Profile updated successfully.", data: userUpdate });
    }
  } catch (error) {
    console.error(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const { id } = req.params;

    const userDelete = await userModel.findByIdAndUpdate(id, {
      isDeleted: true,
    });

    if (userDelete) {
      res.status(200).json({ message: "User deleted successfully" });
    }
  } catch (error) {
    console.error(error);
  }
}

module.exports = { userList, editProfile, deleteUser };
