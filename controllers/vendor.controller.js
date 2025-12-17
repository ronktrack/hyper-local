const vendorModel = require("../models/vendor.model");

async function createVendor(req, res, next) {
  try {
    const { name, location, shopType, status, latLong } = req.body;

    const vendor = new vendorModel({
      name,
      location,
      shopType,
      status,
      latLong,
    });

    await vendor.save();

    if (vendor) {
      res
        .status(201)
        .json({ message: "Vendor created successfully", data: vendorSave });
    }
  } catch (error) {
    console.error(error);
  }
}

async function updateVendor(req, res, next) {
  try {
    const { id } = req.params;
    const { name, location, shopType, status, latLong } = req.body;

    const vendorUpdate = await vendorModel.updateOne(id, {
      name,
      location,
      shopType,
      status,
      latLong,
    });

    if (vendorUpdate) {
      res
        .status(200)
        .json({ message: "Vendor updated successfully", data: vendorUpdate });
    }
  } catch (error) {
    console.error(error);
  }
}

async function deleteVendor(req, res, next) {
  try {
    const { id } = req.params;

    const vendorDelete = await vendorModel.findByIdAndUpdate(id, {
      isDeleted: true,
    });

    if (vendorDelete) {
      res
        .status(200)
        .json({ message: "Vendor deleted successfully", data: vendorDelete });
    }
  } catch (error) {
    console.error(error);
  }
}

async function favUnfavVendors(req, res, next) {
  try {
    const { user } = req.user;
    const { vendorId } = req.params;

    // check if vendor is exist
    const vendorData = await vendorModel.findById(vendorId);

    if (!vendorData) {
      res.status(404).json({ message: "Vendor not found." });
    }

    // vendor is in fav or not
    const checkFav = await userModel.find({
      "favouriteVendors.id": { $in: user.favouriteVendors },
      _id: user._id,
    });

    // if not exist add to fav
    if (!checkFav) {
      await userModel.findByIdAndUpdate(
        user._id,
        { $push: { favouriteVendors: vendorId } },
        { new: true }
      );

      res.status(200).json({ message: "Vendor added to favourites." });
    } else {
      // if exist remove from fav
      await userModel.findByIdAndUpdate(
        user._id,
        { $pull: { favouriteVendors: vendorId } },
        { new: true }
      );

      res.status(200).json({ message: "Vendor remove from favourites." });
    }
  } catch (error) {
    console.error(error);
  }
}

async function listVendors(req, res, next) {
  try {
    const { limit, page } = req.body;
    const pageNum = parseInt(page) || 1;
    const docLimit = parseInt(limit) || 10;

    const documents = await vendorModel
      .find({ isDeleted: false })
      .skip((page - 1) * docLimit) // Skip documents for previous pages
      .limit(docLimit) // Limit the number of documents
      .toArray();

    const totalDocuments = await vendorModel.countDocuments();

    const user = await userModel.findById(req.user.id);

    res.status(200).json({
      message: "Vendor list fetched successfully",
      data: {
        pageNumber: pageNum,
        docLimit,
        totalPages: Math.ceil(totalDocuments / docLimit),
        favouriteVendors: user.favouriteVendors.length(),
        documents,
      },
    });
  } catch (error) {
    console.error(error);
  }
}

async function nearByVendors(req, res, next) {
  try {
    const { lat, long, radius, vendorLimit } = req.query;

    const vendors = await vendorModel.aggregate([
      {
        $geoNear: {
          type: "Point",
          coordinates: [parseFloat(long), parseFloat(lat)],
          maxDistance: radius,
          query: {
            status: true,
          },
          maxDistance: radius,
          distanceField: "distance",
        },
      },
      {
        $project: {
          _id: 1,
          distance: 1,
        },
      },
      {
        $sort: {
          distance: 1,
        },
      },
      { $limit: vendorLimit },
    ]);
  } catch (error) {
    console.error(error);
  }
}

module.exports = {
  createVendor,
  updateVendor,
  listVendors,
  deleteVendor,
  favUnfavVendors,
  nearByVendors,
};
